import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RitualCard from "@/components/RitualCard";
import { ArrowLeft } from "lucide-react";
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
              Discover the significance of various Hindu ceremonies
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
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                {ritual.name}
              </h1>
            </div>
          </div>

          <div className="bg-card rounded-2xl shadow-card p-6">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
              About This Ritual
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {ritual.fullDescription}
            </p>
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
