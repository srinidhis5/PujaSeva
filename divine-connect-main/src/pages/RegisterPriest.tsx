import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type React from "react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle, ChevronLeft, ChevronRight, MapPin, User, Users } from "lucide-react";

const chennaiAreas = [
  { area: "Mambalam", city: "Chennai", pincode: "600041" },
  { area: "Adayar", city: "Chennai", pincode: "600020" },
  { area: "Tiruvanmiyur", city: "Chennai", pincode: "600041" },
  { area: "Adambakkam", city: "Chennai", pincode: "600088" },
  { area: "Velachery", city: "Chennai", pincode: "600042" },
  { area: "Mylapore", city: "Chennai", pincode: "600004" },
  { area: "T. Nagar", city: "Chennai", pincode: "600017" },
  { area: "Anna Nagar", city: "Chennai", pincode: "600040" },
  { area: "Tambaram", city: "Chennai", pincode: "600045" },
  { area: "Porur", city: "Chennai", pincode: "600116" },
];

const experienceOptions = ["0-1 year", "1-5 years", "5-10 years", "> 10 years"];
const eventOptions = [
  "All",
  "Griha Pravesh",
  "Sri Satyanarayana Puja",
  "Sri Ganapathy Puja",
  "Sri Navagraha Puja",
];
const serviceModeOptions = ["In Person", "Virtual"];

const steps = ["Role", "Details", "Location", "Profile", "Review"];

const RegisterPriest = () => {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<"customer" | "vadhiyar" | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [experience, setExperience] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("Chennai");
  const [pincode, setPincode] = useState("");
  const [profile, setProfile] = useState("");
  const [events, setEvents] = useState<string[]>([]);
  const [serviceModes, setServiceModes] = useState<string[]>(["In Person", "Virtual"]);
  const [image, setImage] = useState("");
  const navigate = useNavigate();
  const { registerPriest } = useAuth();
  const queryClient = useQueryClient();

  const selectedArea = useMemo(() => chennaiAreas.find((item) => item.area === area), [area]);
  const profileWords = profile.trim() ? profile.trim().split(/\s+/).length : 0;
  const location = area ? `${area}, ${city} - ${pincode}` : "";

  const handleAreaChange = (value: string) => {
    const nextArea = chennaiAreas.find((item) => item.area === value);
    setArea(value);
    setCity(nextArea?.city || "Chennai");
    setPincode(nextArea?.pincode || "");
  };

  const handleEventChange = (eventName: string) => {
    if (eventName === "All") {
      setEvents(events.includes("All") ? [] : ["All"]);
      return;
    }
    const withoutAll = events.filter((item) => item !== "All");
    setEvents(
      withoutAll.includes(eventName)
        ? withoutAll.filter((item) => item !== eventName)
        : [...withoutAll, eventName],
    );
  };

  const handleServiceModeChange = (mode: string) => {
    setServiceModes((current) => {
      const next = current.includes(mode)
        ? current.filter((item) => item !== mode)
        : [...current, mode];
      return next.length ? next : current;
    });
  };

  const handleImageUpload = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid file", description: "Please upload a JPG, PNG, or WebP image." });
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast({ title: "Image too large", description: "Please upload an image smaller than 2 MB." });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const canContinue = () => {
    if (step === 0) return Boolean(role);
    if (role === "customer") return true;
    if (step === 1) return Boolean(name.trim() && phone.trim().length >= 6 && experience);
    if (step === 2) return Boolean(area && city && pincode);
    if (step === 3) return Boolean(profile.trim() && profileWords <= 500 && events.length > 0 && serviceModes.length > 0);
    return true;
  };

  const goNext = () => {
    if (!canContinue()) {
      toast({ title: "Complete this step", description: "Please fill the required details before continuing." });
      return;
    }
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const handleSubmit = async () => {
    if (!canContinue()) return;
    if (role === "customer") {
      navigate("/search");
      return;
    }

    try {
      await registerPriest({
        name,
        phone,
        email,
        location,
        address: location,
        city,
        pincode,
        experience,
        specialties: events.includes("All") ? eventOptions.filter((item) => item !== "All").join(", ") : events.join(", "),
        serviceModes: serviceModes.join(", "),
        languages: "Tamil, Sanskrit, English",
        education: "Traditional Vedic training",
        priceRange: "Pricing on request",
        image,
        bio: profile,
      });
      queryClient.invalidateQueries({ queryKey: ["priests"] });
      toast({ title: "Registration successful", description: "Your Vadhiyar profile is created and can still be edited later." });
      navigate("/search");
    } catch (err: any) {
      toast({ title: "Registration failed", description: err?.message || "Unable to register." });
    }
  };

  return (
    <div className="min-h-screen alive-page bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 relative z-10">
        <div className="mx-auto max-w-4xl rounded-2xl bg-card p-6 shadow-card md:p-8">
          <div className="mb-6">
            <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Registration</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Choose Customer or Vadhiyar, then complete the required details step by step.
            </p>
          </div>

          <div className="mb-8 grid grid-cols-5 gap-2">
            {steps.map((label, index) => (
              <div key={label} className="text-center">
                <div
                  className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                    step >= index ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step > index ? <CheckCircle className="h-4 w-4" /> : index + 1}
                </div>
                <div className={`mt-1 text-[11px] font-medium ${step >= index ? "text-saffron" : "text-muted-foreground"}`}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`rounded-2xl border-2 p-6 text-left transition-all hover:-translate-y-1 hover:shadow-elevated ${
                  role === "customer" ? "border-primary bg-primary/5" : "border-border bg-background/70"
                }`}
              >
                <Users className="mb-4 h-9 w-9 text-saffron" />
                <h2 className="font-serif text-xl font-semibold">I am a Customer</h2>
                <p className="mt-2 text-sm text-muted-foreground">Search Vadhiyars, view profiles, and book pujas.</p>
              </button>
              <button
                type="button"
                onClick={() => setRole("vadhiyar")}
                className={`rounded-2xl border-2 p-6 text-left transition-all hover:-translate-y-1 hover:shadow-elevated ${
                  role === "vadhiyar" ? "border-primary bg-primary/5" : "border-border bg-background/70"
                }`}
              >
                <User className="mb-4 h-9 w-9 text-saffron" />
                <h2 className="font-serif text-xl font-semibold">I am a Vadhiyar</h2>
                <p className="mt-2 text-sm text-muted-foreground">Create your profile with experience, area, and event details.</p>
              </button>
            </div>
          )}

          {role === "customer" && step > 0 && (
            <div className="rounded-2xl border border-saffron/20 bg-saffron/10 p-6">
              <h2 className="font-serif text-xl font-semibold">Customer Access</h2>
              <p className="mt-2 text-muted-foreground">
                Customers can directly search Vadhiyars and book pujas. You can continue to the search page now.
              </p>
              <Button className="mt-4" asChild>
                <Link to="/search">Find Vadhiyars</Link>
              </Button>
            </div>
          )}

          {role === "vadhiyar" && step === 1 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full Name">
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter full name" />
              </Field>
              <Field label="Total Years of Experience">
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={experience} onChange={(e) => setExperience(e.target.value)}>
                  <option value="">Select experience</option>
                  {experienceOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </Field>
              <Field label="Mobile Number">
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
              </Field>
              <Field label="Email">
                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
              </Field>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Profile Photo</label>
                <div className="mt-2 flex flex-col gap-4 rounded-xl border border-border bg-muted/40 p-4 sm:flex-row">
                  <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
                    {image ? <img src={image} alt="Profile preview" className="h-full w-full object-cover" /> : <span className="px-3 text-center text-xs text-muted-foreground">JPG, PNG, WebP</span>}
                  </div>
                  <div className="flex-1">
                    <Input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => handleImageUpload(e.target.files?.[0])} className="bg-background" />
                    <p className="mt-2 text-xs text-muted-foreground">Optional. Upload a clear photo, max 2 MB.</p>
                    {image && <Button type="button" variant="ghost" size="sm" className="mt-2" onClick={() => setImage("")}>Remove photo</Button>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {role === "vadhiyar" && step === 2 && (
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Area">
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={area} onChange={(e) => handleAreaChange(e.target.value)}>
                  <option value="">Select Chennai area</option>
                  {chennaiAreas.map((item) => <option key={item.area}>{item.area}</option>)}
                </select>
              </Field>
              <Field label="City">
                <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={city} onChange={(e) => setCity(e.target.value)}>
                  <option>Chennai</option>
                </select>
              </Field>
              <Field label="Pincode">
                <Input value={pincode} readOnly placeholder="Auto-filled" />
              </Field>
              <div className="md:col-span-3 rounded-2xl border border-saffron/20 bg-saffron/10 p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-saffron" />
                  <div>
                    <p className="font-medium text-foreground">Complete Location</p>
                    <p className="text-sm text-muted-foreground">{selectedArea ? location : "Select an area to auto-fill city and pincode."}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {role === "vadhiyar" && step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium">Profile</label>
                <Textarea
                  value={profile}
                  onChange={(e) => setProfile(e.target.value)}
                  placeholder="Write your Vadhiyar profile, puja experience, family tradition, and how you guide customers. Maximum 500 words."
                  className="mt-2 min-h-[180px]"
                />
                <p className={`mt-2 text-xs ${profileWords > 500 ? "text-destructive" : "text-muted-foreground"}`}>
                  {profileWords}/500 words
                </p>
              </div>
              <div>
                <label className="text-sm font-medium">Event Experience</label>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {eventOptions.map((eventName) => (
                    <button
                      type="button"
                      key={eventName}
                      onClick={() => handleEventChange(eventName)}
                      className={`rounded-xl border-2 p-3 text-left text-sm font-semibold transition-all ${
                        events.includes(eventName) ? "border-primary bg-primary/5 text-saffron" : "border-border bg-background/70 text-foreground"
                      }`}
                    >
                      {eventName}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Available For</label>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {serviceModeOptions.map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => handleServiceModeChange(mode)}
                      className={`rounded-xl border-2 p-3 text-left text-sm font-semibold transition-all ${
                        serviceModes.includes(mode) ? "border-primary bg-primary/5 text-saffron" : "border-border bg-background/70 text-foreground"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {role === "vadhiyar" && step === 4 && (
            <div className="space-y-4">
              <h2 className="font-serif text-xl font-semibold">Review and Edit</h2>
              <ReviewRow label="Full Name" value={name} onEdit={() => setStep(1)} />
              <ReviewRow label="Experience" value={experience} onEdit={() => setStep(1)} />
              <ReviewRow label="Location" value={location} onEdit={() => setStep(2)} />
              <ReviewRow label="Profile" value={`${profileWords} words entered`} onEdit={() => setStep(3)} />
              <ReviewRow label="Event Experience" value={events.join(", ")} onEdit={() => setStep(3)} />
              <ReviewRow label="Available For" value={serviceModes.join(", ")} onEdit={() => setStep(3)} />
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {step > 0 && (
              <Button type="button" variant="outline" className="flex-1" onClick={() => setStep((current) => Math.max(current - 1, 0))}>
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            {step < steps.length - 1 && !(role === "customer" && step > 0) && (
              <Button type="button" variant="hero" className="flex-1" onClick={goNext}>
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
            {(step === steps.length - 1 || (role === "customer" && step > 0)) && (
              <Button type="button" variant="hero" className="flex-1" onClick={handleSubmit}>
                {role === "customer" ? "Continue as Customer" : "Submit Registration"}
              </Button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="text-sm font-medium">{label}</label>
    <div className="mt-1">{children}</div>
  </div>
);

const ReviewRow = ({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) => (
  <div className="flex items-center justify-between gap-4 rounded-xl bg-muted/50 p-4">
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium text-foreground">{value || "-"}</p>
    </div>
    <Button type="button" variant="outline" size="sm" onClick={onEdit}>
      Edit
    </Button>
  </div>
);

export default RegisterPriest;
