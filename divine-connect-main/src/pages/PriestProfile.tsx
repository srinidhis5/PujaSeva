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

const formatPriestNumber = (id: string) => {
  const digits = id.match(/\d+/g)?.join("") || "1";
  return `PS-${digits.padStart(4, "0").slice(-4)}`;
};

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

  const priestNumber = formatPriestNumber(priest.id);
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

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Profile */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <div className="bg-card rounded-2xl shadow-card overflow-hidden">
                <div className="relative h-48 gradient-warm">
                  <div className="absolute -bottom-16 left-6">
                    <img
                      src={priest.image}
                      alt={priest.name}
                      className="w-32 h-32 rounded-2xl border-4 border-background object-cover shadow-elevated"
                    />
                  </div>
                </div>
                <div className="pt-20 pb-6 px-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                          {priest.name}
                        </h1>
                        {priest.available && (
                          <Badge variant="success" className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Available
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="rounded-full bg-saffron/10 px-3 py-1">
                          <span className="font-medium text-saffron">Unique No. {priestNumber}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {priest.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {priest.experience} experience
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {serviceModes.map((mode) => (
                          <Badge key={mode} variant={mode === "Virtual" ? "gold" : "saffron"} className="flex items-center gap-1">
                            {mode === "Virtual" ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                            {mode}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button variant="hero" size="lg" onClick={() => setBookingModalOpen(true)}>
                      <Calendar className="w-4 h-4" />
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">About</h2>
                <p className="text-muted-foreground leading-relaxed">{priest.bio}</p>
              </div>

              {/* Services */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Categories of Pujas</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {priest.specialties.map((specialty) => (
                    <div
                      key={specialty}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                    >
                      <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <span className="font-medium text-foreground">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pujas Performed */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">No. of Pujas Performed</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {Object.entries(priest.pujaCounts || {}).map(([name, count]) => (
                    <div key={name} className="flex items-center justify-between rounded-xl bg-muted/50 p-4">
                      <span className="font-medium text-foreground">{name}</span>
                      <Badge variant="gold">{count}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Pricing */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Pricing</h3>
                <div className="text-2xl font-bold text-saffron mb-2">{priest.priceRange}</div>
                <p className="text-sm text-muted-foreground mb-4">
                  Pricing varies based on ritual type and requirements
                </p>
                <Button variant="hero" className="w-full" onClick={() => setBookingModalOpen(true)}>
                  Book Appointment
                </Button>
              </div>

              {/* Quick Info */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Quick Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Unique Number</p>
                      <p className="font-medium text-foreground">{priestNumber}</p>
                    </div>
                  </div>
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

              {/* Contact */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Contact</h3>
                <div className="space-y-3">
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
