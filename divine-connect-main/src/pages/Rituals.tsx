import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RitualCard from "@/components/RitualCard";
import { Badge } from "@/components/ui/badge";
import { rituals } from "@/data/rituals";

const categories = ["All", "Daily Puja", "Special Occasion", "Vedic Ritual", "Life Events"];

const Rituals = () => {
  return (
    <div className="min-h-screen alive-page bg-background">
      <Header />

      {/* Hero */}
      <section className="py-16 gradient-subtle relative z-10">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="maroon" className="mb-4">Sacred Ceremonies</Badge>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Explore Our <span className="text-gradient">Rituals</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the significance, materials, and procedures for various Hindu ceremonies. 
            Find the perfect ritual for your spiritual needs.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  category === "All"
                    ? "gradient-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rituals Grid */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rituals.map((ritual) => (
              <RitualCard key={ritual.id} {...ritual} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rituals;
