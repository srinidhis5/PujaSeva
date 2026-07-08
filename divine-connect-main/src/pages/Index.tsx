import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PriestCard from "@/components/PriestCard";
import RitualCard from "@/components/RitualCard";
import BookingModal from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  FlameKindling,
  Users,
} from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import havanImg from "@/assets/ritual-havan.jpg";
import satyanarayanImg from "@/assets/ritual-satyanarayan.jpg";
import weddingImg from "@/assets/ritual-wedding.jpg";
import ganeshImg from "@/assets/ritual-ganesh.jpg";
import { usePriests } from "@/lib/priests";
import type { Priest } from "@/types/priest";
import { rituals } from "@/data/rituals";

const Index = () => {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPriest, setSelectedPriest] = useState<Priest | null>(null);
  const [activeExplore, setActiveExplore] = useState("rituals");
  const { data: priests = [], isLoading } = usePriests();
  const featuredPriests = priests.slice(0, 3);

  useEffect(() => {
    const syncHash = () => {
      const target = window.location.hash.replace("#", "");
      if (["more", "rituals"].includes(target)) setActiveExplore(target);
      if (!target) return;
      window.requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const handleBookPriest = (priest: Priest) => {
    setSelectedPriest(priest);
    setBookingModalOpen(true);
  };

  const ceremonies = [
    {
      name: "Ayush Homam",
      tamil: "Aayushya Homam",
      image: havanImg,
      description: "A longevity and wellbeing homam commonly performed for children and important birthday milestones.",
    },
    {
      name: "Poonal",
      tamil: "Upanayanam / Yagnopaveetham",
      image: satyanarayanImg,
      description: "The sacred thread ceremony where the child is initiated into Gayatri mantra and disciplined Vedic learning.",
    },
    {
      name: "Marriage",
      tamil: "Vivaham / Kalyanam",
      image: weddingImg,
      description: "Traditional Hindu wedding ceremony with homam, vows, family rituals, and blessings.",
    },
    {
      name: "Sasti",
      tamil: "Shasti / Sashti Viratham",
      image: ganeshImg,
      description: "Murugan-focused observance and puja, often connected with family prayers, protection, and wellbeing.",
    },
    {
      name: "60 Years",
      tamil: "Shashtiabdapoorthi",
      image: havanImg,
      description: "A 60th-year blessing ceremony marking the completion of the traditional sixty-year cycle.",
    },
    {
      name: "80 Years",
      tamil: "Sathabhishekam",
      image: satyanarayanImg,
      description: "An 80th-year elder blessing ceremony, usually performed with family prayers and Vedic rituals.",
    },
  ];

  const exploreTabs = [
    { id: "more", label: "More", icon: ChevronRight },
    { id: "pandits", label: "Pandits", icon: Users },
    { id: "rituals", label: "Rituals", icon: FlameKindling },
  ];

  const renderExploreDetails = () => {
    if (activeExplore === "pandits") {
      return (
        <div>
          <h3 className="font-serif text-2xl font-bold text-foreground">Find the right Pandit</h3>
          <p className="mt-2 text-muted-foreground">
            Browse by experience, availability, puja categories, and ceremony fit. Full details open only after selecting a Pandit.
          </p>
          <Button className="mt-5" variant="hero" asChild>
            <Link to="/search">View Pandits <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      );
    }

    if (activeExplore === "rituals") {
      return (
        <div className="space-y-8">
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground">Rituals</h3>
            <p className="mt-2 text-muted-foreground">The original pujas are still here, with their pictures and details.</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {rituals.map((ritual) => (
                <RitualCard key={ritual.id} {...ritual} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground">Ceremonies</h3>
            <p className="mt-2 text-muted-foreground">Additional Brahmin ceremony categories with familiar naming.</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {ceremonies.map((ceremony) => (
                <div key={ceremony.name} className="overflow-hidden rounded-2xl bg-card shadow-card">
                  <div className="relative h-44">
                    <img src={ceremony.image} alt={ceremony.name} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="font-serif text-xl font-semibold text-primary-foreground">{ceremony.name}</p>
                      <p className="text-sm font-medium text-gold">{ceremony.tamil}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground">{ceremony.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeExplore === "more") {
      return (
        <div>
          <h3 className="font-serif text-2xl font-bold text-foreground">Simple booking flow</h3>
          <p className="mt-2 text-muted-foreground">
            Start with a ceremony, choose a Pandit, check full details, then book with customer contact and event details.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Search", "Review", "Book"].map((step) => (
              <div key={step} className="rounded-xl bg-muted/60 p-4 text-center font-semibold text-foreground">{step}</div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen home-page">
      <Header />

      <section className="relative min-h-[78vh] flex items-center overflow-hidden">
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
              <BookOpen className="w-3 h-3 mr-1" />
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

            <div className="flex flex-col gap-3 sm:flex-row animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Button variant="hero" size="lg" asChild>
                <Link to="/search">
                  Find Pandits
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground/60 bg-background/10 text-primary-foreground hover:bg-background hover:text-foreground" asChild>
                <Link to="#rituals">View Rituals</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="pandits" className="scroll-mt-24 py-12 home-section-cream">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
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
              <PriestCard key={priest.id} {...priest} compact onBook={() => handleBookPriest(priest)} />
            ))}
          </div>
        </div>
      </section>

      <section id="rituals" className="scroll-mt-24 py-12 home-section-saffron">
        <div className="container mx-auto px-4">
          <span id="more" className="block scroll-mt-24" />
          <div className="mb-8">
            <Badge variant="saffron" className="mb-4 bg-saffron text-primary-foreground border-saffron/40">Explore</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold home-force-title">
              Choose by <span className="text-saffron">Ritual</span>
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
            <div className="rounded-2xl bg-card p-3 shadow-card">
              {exploreTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveExplore(tab.id)}
                  className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    activeExplore === tab.id ? "bg-saffron text-primary-foreground" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-card p-5 shadow-card md:p-6">
              {renderExploreDetails()}
            </div>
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
