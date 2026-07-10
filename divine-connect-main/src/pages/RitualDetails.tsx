import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RitualCard from "@/components/RitualCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  IndianRupee, 
  ArrowLeft,
  CheckCircle,
  ShoppingBag,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { rituals } from "@/data/rituals";

const RitualDetails = () => {
  const { id } = useParams();
  const ritual = rituals.find((r) => r.id === id);

  if (!ritual) {
    return (
      <div className="min-h-screen alive-page bg-background">
        <Header />
        <main className="py-20 relative z-10">
          <div className="container mx-auto px-4">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Our Rituals
            </h1>
            <p className="text-muted-foreground mb-12">
              Discover the significance and requirements of various Hindu ceremonies
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rituals.map((r) => (
                <RitualCard key={r.id} {...r} />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen alive-page bg-background">
      <Header />

      <main className="py-8 relative z-10">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link
            to="/rituals"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Rituals
          </Link>

          {/* Hero Section */}
          <div className="relative rounded-3xl overflow-hidden mb-8 bg-foreground">
            <img
              src={ritual.image}
              alt={ritual.name}
              className="w-full h-64 md:h-96 object-contain"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <Badge variant="maroon" className="mb-3">{ritual.category}</Badge>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                {ritual.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{ritual.duration}</span>
                </div>
                <div className="flex items-center gap-1 text-gold font-semibold">
                  <IndianRupee className="w-4 h-4" />
                  <span>{ritual.priceRange}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
                  About This Ritual
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {ritual.fullDescription}
                </p>
              </div>

              {/* Benefits */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold" />
                  Benefits
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {ritual.benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl bg-muted/50"
                    >
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials Required */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h2 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-saffron" />
                  Materials Required (Samagri)
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  The following items are typically needed for this puja. Your priest may provide these or 
                  guide you on where to purchase them.
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {ritual.materials.map((material, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 rounded-lg bg-muted/50"
                    >
                      <div className="w-2 h-2 rounded-full bg-saffron" />
                      <span className="text-sm text-foreground">{material}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Book Now Card */}
              <div className="bg-card rounded-2xl shadow-card p-6 sticky top-24">
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                  <div className="flex items-center justify-center gap-1 text-3xl font-bold text-saffron">
                    <IndianRupee className="w-6 h-6" />
                    {ritual.priceRange.split(" ")[0]}
                  </div>
                </div>
                <Button variant="hero" size="lg" className="w-full mb-4" asChild>
                  <Link to="/search">
                    Find a Priest
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Prices may vary based on location and specific requirements
                </p>
              </div>

              {/* Quick Info */}
              <div className="bg-card rounded-2xl shadow-card p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                  Quick Info
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium text-foreground">{ritual.duration}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Category</span>
                    <Badge variant="maroon">{ritual.category}</Badge>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Popularity</span>
                    <Badge variant={ritual.popularity === "High" ? "saffron" : "gold"}>
                      {ritual.popularity} Demand
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Materials</span>
                    <span className="font-medium text-foreground">{ritual.materials.length} items</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Rituals */}
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
              Explore Other Rituals
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rituals
                .filter((r) => r.id !== ritual.id)
                .slice(0, 4)
                .map((r) => (
                  <RitualCard key={r.id} {...r} />
                ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RitualDetails;
