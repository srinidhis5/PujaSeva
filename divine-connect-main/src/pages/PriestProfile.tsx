import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  Languages,
  GraduationCap,
  ArrowLeft,
  Calendar,
  MessageCircle,
  ExternalLink,
  Video
} from "lucide-react";
import { usePriest } from "@/lib/priests";

const PriestProfile = () => {
  const { id } = useParams();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const { data: priest, isLoading } = usePriest(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading priest profile...</p>
      </div>
    );
  }

  if (!priest) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-2xl font-bold mb-4">Priest Not Found</h1>
          <Button asChild>
            <Link to="/search">Back to Search</Link>
          </Button>
        </div>
      </div>
    );
  }

  const mapAddress = priest.address || priest.location;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;
  const phoneDigits = priest.phone.replace(/\D/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const serviceModes = priest.serviceModes?.length ? priest.serviceModes : ["In Person", "Virtual"];

  return (
    <div className="min-h-screen alive-page bg-background">
      <Header />

      <main className="py-8 relative z-10">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link
            to="/search"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Search
          </Link>

          <div className="grid gap-8 lg:grid-cols-[minmax(320px,0.95fr)_minmax(0,1.05fr)]">
            <div className="overflow-hidden rounded-2xl bg-card shadow-card">
              <div className="relative min-h-[480px]">
                <img src={priest.image} alt={priest.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    {priest.available && (
                      <Badge variant="success" className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Available
                      </Badge>
                    )}
                    {serviceModes.map((mode) => (
                      <Badge key={mode} variant={mode === "Virtual" ? "gold" : "saffron"} className="flex items-center gap-1">
                        {mode === "Virtual" ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                        {mode}
                      </Badge>
                    ))}
                  </div>
                  <h1 className="mt-4 font-serif text-3xl font-bold text-primary-foreground md:text-5xl">{priest.name}</h1>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-primary-foreground/90">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{priest.location}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{priest.experience} experience</span>
                  </div>
                  <Button variant="hero" size="lg" className="mt-6" onClick={() => setBookingModalOpen(true)}>
                    <Calendar className="w-4 h-4" />
                    Book Now
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-card p-5 shadow-card sm:col-span-2">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-3">Full Details</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{priest.bio}</p>
              </div>

              <div className="rounded-2xl bg-card p-5 shadow-card">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Puja Categories</h3>
                <div className="space-y-2">
                  {priest.specialties.map((specialty) => (
                    <div key={specialty} className="flex items-center gap-2 rounded-xl bg-muted/50 p-3">
                      <CheckCircle className="h-4 w-4 text-saffron" />
                      <span className="text-sm font-medium text-foreground">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-card p-5 shadow-card">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Pricing</h3>
                <div className="text-2xl font-bold text-saffron">{priest.priceRange}</div>
                <p className="mt-1 text-sm text-muted-foreground">Varies by ritual type and requirements.</p>
              </div>

              <div className="rounded-2xl bg-card p-5 shadow-card">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Quick Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Video className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Service Mode</p>
                      <p className="font-medium text-foreground">{serviceModes.join(", ")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Languages className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Languages</p>
                      <p className="font-medium text-foreground">{priest.languages.join(", ")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Education</p>
                      <p className="font-medium text-foreground">{priest.education}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Complete Address</p>
                      <a
                        href={mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-foreground hover:text-saffron transition-colors inline-flex items-start gap-2"
                      >
                        <span>{mapAddress}</span>
                        <ExternalLink className="w-4 h-4 mt-1 shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {Object.keys(priest.pujaCounts || {}).length > 0 && (
                <div className="rounded-2xl bg-card p-5 shadow-card sm:col-span-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Pujas Performed</h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {Object.entries(priest.pujaCounts || {}).map(([name, count]) => (
                      <div key={name} className="flex items-center justify-between rounded-xl bg-muted/50 p-3">
                        <span className="text-sm font-medium text-foreground">{name}</span>
                        <Badge variant="gold">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-card rounded-2xl shadow-card p-5 sm:col-span-2">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Contact</h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  <a
                    href={`tel:${priest.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">Call {priest.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-green-700" />
                    <span className="text-sm text-foreground">WhatsApp {priest.phone}</span>
                  </a>
                  <a
                    href={`mailto:${priest.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground">{priest.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        priest={priest}
      />
    </div>
  );
};

export default PriestProfile;
