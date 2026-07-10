import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/AuthContext";
import { fetchPriestById, updatePriest } from "@/lib/priests";
import { toast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import type { Priest } from "@/types/priest";
import type React from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const MyProfile = () => {
  const { user, token, refreshMe } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [priestId, setPriestId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [experience, setExperience] = useState("");
  const [specialties, setSpecialties] = useState("");
  const [serviceModes, setServiceModes] = useState("");
  const [languages, setLanguages] = useState("");
  const [education, setEducation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const populateProfile = (priest: Partial<Priest> & Record<string, unknown>) => {
    setPriestId(String(priest.id || user?.priestId || ""));
    setName(String(priest.name || user?.name || ""));
    setPhone(String(priest.phone || user?.phone || ""));
    setEmail(String(priest.email || user?.email || ""));
    setLocation(String(priest.location || ""));
    setAddress(String(priest.address || ""));
    setExperience(String(priest.experience || ""));
    setSpecialties(Array.isArray(priest.specialties) ? priest.specialties.join(", ") : String(priest.specialties || ""));
    setServiceModes(Array.isArray(priest.serviceModes) ? priest.serviceModes.join(", ") : String(priest.serviceModes || ""));
    setLanguages(Array.isArray(priest.languages) ? priest.languages.join(", ") : String(priest.languages || ""));
    setEducation(String(priest.education || ""));
    setPriceRange(String(priest.priceRange || ""));
    setBio(String(priest.bio || ""));
    setImage(String(priest.image || ""));
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "priest") {
      navigate("/search");
      return;
    }

    let cancelled = false;
    refreshMe()
      .then(async (data) => {
        if (cancelled) return;
        let priest = data?.priest as (Partial<Priest> & Record<string, unknown>) | undefined;
        const fallbackPriestId = String(priest?.id || data?.user?.priestId || user.priestId || "");
        if (!priest && fallbackPriestId) {
          priest = await fetchPriestById(fallbackPriestId);
        }
        if (!priest) {
          setIsLoading(false);
          return;
        }
        populateProfile(priest);
        setIsLoading(false);
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  // refreshMe is intentionally omitted because it is recreated by the auth provider.
  // The profile should reload when the logged-in user changes, not on every auth render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, user?.id, user?.role]);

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

  const handleSave = async () => {
    if (!priestId) {
      toast({ title: "Profile unavailable", description: "Please log in again with your Vadhiyar account." });
      return;
    }
    if (!name.trim() || phone.trim().length < 6 || !location.trim() || !experience.trim() || !bio.trim() || !specialties.trim()) {
      toast({ title: "Complete required fields", description: "Name, phone, location, experience, bio, and puja categories are required." });
      return;
    }

    try {
      setIsSaving(true);
      await updatePriest(
        priestId,
        {
          name,
          phone,
          email,
          location,
          address: address || location,
          experience,
          specialties: specialties.split(",").map((item) => item.trim()).filter(Boolean),
          serviceModes: serviceModes.split(",").map((item) => item.trim()).filter(Boolean),
          languages: languages.split(",").map((item) => item.trim()).filter(Boolean),
          education,
          priceRange,
          bio,
          image,
          available: true,
        },
        token,
      );
      queryClient.invalidateQueries({ queryKey: ["priests"] });
      queryClient.invalidateQueries({ queryKey: ["priests", priestId] });
      toast({ title: "Profile updated", description: "Your Vadhiyar profile changes are live." });
    } catch (err: unknown) {
      toast({ title: "Update failed", description: err instanceof Error ? err.message : "Unable to update profile." });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen alive-page bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 relative z-10">
        <div className="mx-auto max-w-4xl rounded-2xl bg-card p-6 shadow-card md:p-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">My Vadhiyar Profile</h1>
              <p className="mt-1 text-sm text-muted-foreground">Edit the details customers see in search and on your profile page.</p>
            </div>
            {priestId && (
              <Button asChild variant="outline">
                <Link to={`/priest/${priestId}`}>View Public Profile</Link>
              </Button>
            )}
          </div>

          {isLoading ? (
            <p className="text-muted-foreground">Loading profile...</p>
          ) : !priestId ? (
            <div className="rounded-xl bg-muted/50 p-4 text-muted-foreground">
              Your Vadhiyar profile could not be found. Please register again or log in with the email used during registration.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full Name">
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </Field>
                <Field label="Mobile Number">
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </Field>
                <Field label="Email">
                  <Input value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <Field label="Experience">
                  <Input value={experience} onChange={(e) => setExperience(e.target.value)} />
                </Field>
                <Field label="Location">
                  <Input value={location} onChange={(e) => setLocation(e.target.value)} />
                </Field>
                <Field label="Complete Address">
                  <Input value={address} onChange={(e) => setAddress(e.target.value)} />
                </Field>
                <Field label="Puja Categories">
                  <Input value={specialties} onChange={(e) => setSpecialties(e.target.value)} placeholder="Sri Ganesh Puja, Griha Pravesh" />
                </Field>
                <Field label="Service Modes">
                  <Input value={serviceModes} onChange={(e) => setServiceModes(e.target.value)} placeholder="In Person, Virtual" />
                </Field>
                <Field label="Languages">
                  <Input value={languages} onChange={(e) => setLanguages(e.target.value)} />
                </Field>
                <Field label="Education">
                  <Input value={education} onChange={(e) => setEducation(e.target.value)} />
                </Field>
                <Field label="Price Range">
                  <Input value={priceRange} onChange={(e) => setPriceRange(e.target.value)} />
                </Field>
                <div>
                  <label className="text-sm font-medium">Profile Photo</label>
                  <div className="mt-1 flex gap-4">
                    {image && <img src={image} alt="Profile preview" className="h-20 w-20 rounded-xl object-cover" />}
                    <Input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => handleImageUpload(e.target.files?.[0])} />
                  </div>
                </div>
              </div>

              <Field label="Profile Bio">
                <Textarea value={bio} onChange={(e) => setBio(e.target.value)} className="min-h-[160px]" />
              </Field>

              <Button type="button" variant="hero" onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Saving..." : "Save Profile"}
              </Button>
            </div>
          )}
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

export default MyProfile;
