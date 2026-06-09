import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PriestCard from "@/components/PriestCard";
import RitualCard from "@/components/RitualCard";
import BookingModal from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  MapPin,
  Star,
  Shield,
  Clock,
  ArrowRight,
  Flame,
  Heart,
  CheckCircle,
} from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import { usePriests } from "@/lib/priests";
import type { Priest } from "@/types/priest";
import { rituals } from "@/data/rituals";

const Index = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPriest, setSelectedPriest] = useState<Priest | null>(null);
  const { data: priests = [], isLoading } = usePriests();
  const featuredPriests = priests.slice(0, 3);
  const quickRituals = rituals.slice(0, 4);

  const handleBookPriest = (priest: Priest) => {
    setSelectedPriest(priest);
    setBookingModalOpen(true);
  };

  const features = [
    {
      icon: MapPin,
      title: "Location Based",
      description: "Find priests in your area with distance-based search",
    },
    {
      icon: Shield,
      title: "Verified Priests",
      description: "All priests are verified for authenticity and expertise",
    },
    {
      icon: Star,
      title: "Detailed Profiles",
      description: "Compare services, experience, contact details, and bio",
    },
    {
      icon: Clock,
      title: "Easy Scheduling",
      description: "Book appointments that fit your ceremony schedule",
    },
  ];

  return (
    <div className="min-h-screen home-page">
      <Header />

      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBanner}
            alt="Hindu priest performing puja"
            className="w-full h-full object-cover scale-105 animate-soft-pulse"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-maroon/80 to-foreground/25" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <Badge variant="gold" className="mb-6 animate-fade-in border-gold/40 bg-gold/25 text-gold">
              <Flame className="w-3 h-3 mr-1" />
              Trusted Puja Booking
            </Badge>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-slide-up">
              Connect with Experienced <span className="text-gold">Priests</span> for Your{" "}
              <span className="text-gold">Sacred Rituals</span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Find Hindu priests near you for weddings, pujas, havans, and all spiritual ceremonies.
              View real priest details, compare services, and book with clarity.
            </p>

            <div className="bg-background/95 backdrop-blur rounded-2xl p-4 shadow-elevated border border-gold/30 animate-slide-up hover:border-gold/70 hover:shadow-warm transition-all duration-300" style={{ animationDelay: "0.2s" }}>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-muted rounded-xl transition-colors focus-within:bg-gold/10 focus-within:ring-2 focus-within:ring-gold/50">
                  <Search className="w-5 h-5 text-saffron" />
                  <input
                    type="text"
                    placeholder="Search for ritual or ceremony..."
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-xl md:w-auto transition-colors focus-within:bg-gold/10 focus-within:ring-2 focus-within:ring-gold/50">
                  <MapPin className="w-5 h-5 text-saffron" />
                  <input
                    type="text"
                    placeholder="Your location"
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground md:w-40"
                  />
                </div>
                <Button variant="hero" size="lg" asChild>
                  <Link to="/search">
                    Find Priests
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {quickRituals.map((ritual) => (
                  <Link
                    key={ritual.id}
                    to={`/rituals/${ritual.id}`}
                    className="rounded-full border border-saffron/30 bg-saffron/10 px-3 py-1.5 text-xs font-semibold text-saffron transition-all hover:-translate-y-0.5 hover:bg-saffron hover:text-primary-foreground hover:shadow-warm"
                  >
                    {ritual.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span className="text-sm">Detailed Priest Profiles</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Shield className="w-5 h-5 text-gold" />
                <span className="text-sm">Clear Booking Details</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Heart className="w-5 h-5 text-gold" />
                <span className="text-sm">Ceremony Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 home-section-saffron">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="saffron" className="mb-4 bg-saffron text-primary-foreground border-saffron/40 home-neon-glow">Why Choose Us</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 home-force-title">
              Everything You Need for Your <span className="text-saffron">Spiritual Journey</span>
            </h2>
            <p className="max-w-2xl mx-auto home-force-muted">
              We make it simple to find and book experienced priests for religious ceremonies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="home-force-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 hover:border-saffron/60 border group"
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:animate-glow group-hover:rotate-3 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2 home-force-title">{feature.title}</h3>
                <p className="text-sm home-force-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 home-section-cream">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
            <div>
              <Badge variant="gold" className="mb-4">Featured Priests</Badge>
              <h2 className="font-serif text-3xl md:text-4xl font-bold home-force-title">
                Meet Our <span className="text-saffron">Trusted Pandits</span>
              </h2>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0" asChild>
              <Link to="/search">
                View All Priests
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading && <p className="home-force-muted">Loading registered priests...</p>}
            {!isLoading && featuredPriests.map((priest) => (
              <PriestCard key={priest.id} {...priest} onBook={() => handleBookPriest(priest)} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 home-section-saffron">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold home-force-title">
                Explore Sacred <span className="text-saffron">Ceremonies</span>
              </h2>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0" asChild>
              <Link to="/rituals">
                View All Rituals
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rituals.map((ritual) => (
              <RitualCard key={ritual.id} {...ritual} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 home-section-neon relative overflow-hidden">
        <div className="cta-mandala cta-mandala-left" />
        <div className="cta-mandala cta-mandala-right" />
        <div className="cta-orb cta-orb-one" />
        <div className="cta-orb cta-orb-two" />
        <div className="cta-spark-field" />
        <div className="absolute inset-0 bg-saffron/10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold mb-4">
            Ready to Begin Your Spiritual Journey?
          </h2>
          <p className="text-primary-foreground max-w-2xl mx-auto mb-8">
            Find the right priest, view complete details, and keep your booking information clear.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="gold" size="xl" asChild>
              <Link to="/search">
                Find a Priest Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Link to="/register-priest">
              <Button variant="outline" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground">
                Register as Priest
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        priest={selectedPriest}
      />
    </div>
  );
};

export default Index;
