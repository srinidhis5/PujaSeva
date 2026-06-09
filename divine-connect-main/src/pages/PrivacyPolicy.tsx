import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-card p-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Effective year: 2026</p>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Information We Collect</h2>
              <p>
                PujaSeva collects the information needed to help devotees find priests and make bookings. This may include
                names, phone numbers, email addresses, location details, ceremony addresses, booking dates and times,
                selected puja categories, priest profile details, uploaded profile photos, and short bios.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">How We Use Information</h2>
              <p>
                We use this information to display priest profiles, process booking requests, show booking confirmations,
                help devotees contact priests, improve the service, prevent misuse, and keep accurate records of
                registrations and ceremony requests.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Photo Uploads</h2>
              <p>
                Priest profile photos are used only to display the priest profile in listings and detail pages. Users should
                upload clear and appropriate images that they have permission to use.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Data Sharing</h2>
              <p>
                Booking and contact details may be shared between the devotee and the selected priest for the purpose of
                completing the ceremony. We do not sell personal information. Information may be disclosed if required by
                law or to protect users and the service.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Data Storage</h2>
              <p>
                During local development, some information may be stored in the browser or local project backend. In a
                production deployment, data should be stored securely with appropriate access controls, backups, and
                retention rules.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">User Choices</h2>
              <p>
                Users may request correction or removal of inaccurate profile or booking information by contacting
                sridhar_7@rediffmail.com. Priests are responsible for keeping their displayed service details accurate.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Contact</h2>
              <p>
                For privacy questions, contact PujaSeva at sridhar_7@rediffmail.com or 9884327755.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
