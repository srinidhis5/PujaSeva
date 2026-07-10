import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PriestCard from "@/components/PriestCard";
import RitualCard from "@/components/RitualCard";
import BookingModal from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import { usePriests } from "@/lib/priests";
import type { Priest } from "@/types/priest";
import { rituals } from "@/data/rituals";

const Index = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPriest, setSelectedPriest] = useState<Priest | null>(null);
  const { data: priests = [], isLoading } = usePriests();
  const featuredPriests = priests.slice(0, 3);
  const homamRituals = rituals.filter((ritual) => {
    const text = `${ritual.name} ${ritual.description} ${ritual.category}`.toLowerCase();
    return text.includes("homam") || text.includes("havan");
  });
  const pujaRituals = rituals.filter((ritual) => !homamRituals.includes(ritual));
  const ritualModules = [
    { title: "Pujas & Ceremonies", items: pujaRituals },
    { title: "Homams & Havans", items: homamRituals },
  ];

  useEffect(() => {
    const scrollToHash = () => {
      const target = window.location.hash.replace("#", "");
      if (!target) return;
      window.requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  const handleBookPriest = (priest: Priest) => {
    setSelectedPriest(priest);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen home-page">
      <Header />

      <section className="relative flex min-h-[78vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBanner}
            alt="Hindu priest performing puja"
            className="h-full w-full scale-105 object-cover animate-soft-pulse"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/45" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-2xl">
            <Badge variant="gold" className="mb-6 animate-fade-in border-gold/40 bg-gold/25 text-gold">
              <BookOpen className="mr-1 h-3 w-3" />
              Trusted Puja Booking
            </Badge>

            <h1 className="mb-6 animate-slide-up font-serif text-4xl font-bold text-primary-foreground drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] md:text-5xl lg:text-6xl">
              Connect with Experienced <span className="text-gold">Priests</span> for Your{" "}
              <span className="text-gold">Sacred Rituals</span>
            </h1>

            <p className="animate-slide-up text-lg text-primary-foreground drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)] md:text-xl" style={{ animationDelay: "0.1s" }}>
              Find Hindu priests across India for homams, havans, vrathams, samskaras, kathas, and family ceremonies.
              View real priest details, compare services, and book with clarity.
            </p>
          </div>
        </div>
      </section>

      <section id="pandits" className="scroll-mt-24 py-12 home-section-cream">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col items-start justify-between md:flex-row md:items-center">
            <div>
              <Badge variant="gold" className="mb-4">Featured Priests</Badge>
              <h2 className="font-serif text-3xl font-bold home-force-title md:text-4xl">
                Meet Our <span className="text-saffron">Trusted Pandits</span>
              </h2>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0" asChild>
              <Link to="/search">
                View All Priests
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isLoading && <p className="home-force-muted">Loading registered priests...</p>}
            {!isLoading && featuredPriests.map((priest) => (
              <PriestCard key={priest.id} {...priest} compact onBook={() => handleBookPriest(priest)} />
            ))}
          </div>
        </div>
      </section>

      <section id="rituals" className="scroll-mt-24 py-12 home-section-saffron">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Badge variant="saffron" className="mb-4 border-saffron/40 bg-saffron text-primary-foreground">Explore</Badge>
            <h2 className="font-serif text-3xl font-bold home-force-title md:text-4xl">
              Hindu <span className="text-saffron">Rituals</span>
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Homams, havans, vrathams, kathas, samskaras, annual observances, and milestone ceremonies with South Indian and North Indian naming.
            </p>
          </div>

          <div className="space-y-10">
            {ritualModules.map((module) => (
              <div key={module.title}>
                <h3 className="mb-4 font-serif text-2xl font-bold home-force-title">{module.title}</h3>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {module.items.map((ritual) => (
                    <RitualCard key={ritual.id} {...ritual} homePreview />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link to="/rituals">
                View All Ritual Details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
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
