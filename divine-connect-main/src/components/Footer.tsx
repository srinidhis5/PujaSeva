import { Link } from "react-router-dom";
import { Flame, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Find Priests", to: "/search" },
    { label: "Rituals", to: "/rituals" },
    { label: "Register as Priest", to: "/register-priest" },
  ];

  const popularServices = [
    { label: "Sri Ganesh / Sri Ganapathi Puja", to: "/rituals/ganapathi-homam" },
    { label: "Sri Satyanarayana Puja", to: "/rituals/satyanarayana-vratham" },
    { label: "Griha Pravesh", to: "/rituals/griha-pravesam" },
    { label: "Vivah / Kalyanam", to: "/rituals/vivaham-kalyanam" },
  ];

  return (
    <footer className="alive-footer bg-foreground text-primary-foreground pt-16 pb-8">
      <div className="footer-orb footer-orb-one" />
      <div className="footer-orb footer-orb-two" />
      <div className="footer-pattern" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                <Flame className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-2xl font-bold">PujaSeva</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Connecting devotees with experienced priests for authentic religious ceremonies and spiritual guidance.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Popular Services</h4>
            <ul className="space-y-2">
              {popularServices.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="w-4 h-4 text-gold" />
                sridhar_7@rediffmail.com
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="w-4 h-4 text-gold" />
                9884327755
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 text-gold mt-0.5" />
                Chennai, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/60">
              © 2026 PujaSeva. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
