import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-card p-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Effective year: 2026</p>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Use of PujaSeva</h2>
              <p>
                PujaSeva helps users discover priests, view puja categories, and create booking requests. By using the
                service, users agree to provide accurate information and use the platform only for lawful and respectful
                religious service coordination.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Priest Profiles</h2>
              <p>
                Priests must provide correct names, puja categories, experience, location, contact details, pricing ranges,
                languages, education, profile photos, and bios. Misleading, copied, offensive, or unauthorized content is
                not allowed.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Bookings</h2>
              <p>
                A booking request records the selected priest, ritual, date, time, location, and amount estimate. Final
                confirmation, exact requirements, travel, samagri, and payment arrangements should be agreed between the
                devotee and priest before the ceremony.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Payments and Pricing</h2>
              <p>
                Prices displayed on PujaSeva are ranges or estimates unless explicitly confirmed. Actual pricing may vary
                based on puja type, duration, location, materials, travel, and special requirements.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">User Responsibilities</h2>
              <p>
                Devotees must provide accurate ceremony addresses and contact details. Priests must arrive prepared and
                communicate clearly. All users must behave respectfully and must not misuse contact information.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Limitations</h2>
              <p>
                PujaSeva is a coordination platform. It does not guarantee ceremony outcomes, availability, punctuality,
                pricing, or individual priest performance. Users should verify details before confirming any ceremony.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Contact</h2>
              <p>
                For service questions, contact PujaSeva at sridhar_7@rediffmail.com or 9884327755.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;
