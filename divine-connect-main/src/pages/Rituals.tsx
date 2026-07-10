import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RitualCard from "@/components/RitualCard";
import { Badge } from "@/components/ui/badge";
import { rituals } from "@/data/rituals";

const Rituals = () => {
  const homamRituals = rituals.filter((ritual) => {
    const text = `${ritual.name} ${ritual.description} ${ritual.category}`.toLowerCase();
    return text.includes("homam") || text.includes("havan");
  });
  const pujaRituals = rituals.filter((ritual) => !homamRituals.includes(ritual));
  const ritualModules = [
    { title: "Pujas & Ceremonies", items: pujaRituals },
    { title: "Homams & Havans", items: homamRituals },
  ];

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

      {/* Rituals Grid */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {ritualModules.map((module) => (
              <div key={module.title}>
                <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">{module.title}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {module.items.map((ritual) => (
                    <RitualCard key={ritual.id} {...ritual} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rituals;
