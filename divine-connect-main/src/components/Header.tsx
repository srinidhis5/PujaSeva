import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/#pandits", label: "Pandits" },
    { path: "/#rituals", label: "Rituals" },
    { path: "/#more", label: "More" },
  ];

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" && !location.hash : location.hash === path.replace("/", "");

  const handleNavClick = (path: string) => {
    setIsMenuOpen(false);
    if (path === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const hash = path.split("#")[1];
    if (location.pathname === "/" && hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 site-saffron-header backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" onClick={() => handleNavClick("/")} className="flex items-center gap-2 group">
            <img src="/pujaseva-logo.svg" alt="PujaSeva" className="h-11 w-11 rounded-xl shadow-warm" />
            <span className="font-serif text-xl md:text-2xl font-bold text-saffron">
              PujaSeva
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`text-sm font-medium transition-colors hover:text-primary-foreground ${
                  isActive(link.path)
                    ? "text-gold"
                    : "text-primary-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {user.role === "priest" && (
                  <Link to="/my-profile">
                    <Button variant="ghost" size="sm">
                      My Profile
                    </Button>
                  </Link>
                )}
                <span className="text-sm">Hello, {user.name}</span>
                <Button variant="ghost" size="sm" onClick={() => logout()}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link to="/register-priest">
                  <Button variant="hero" size="sm">
                    Register as Priest
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-slide-up">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4 px-4">
                {user ? (
                  <>
                    {user.role === "priest" && (
                      <Link to="/my-profile" className="w-full" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="outline" size="sm" className="w-full">
                          My Profile
                        </Button>
                      </Link>
                    )}
                    <Button variant="outline" size="sm" className="w-full" onClick={() => logout()}>
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="w-full">
                      <Button variant="outline" size="sm" className="w-full">
                        Log In
                      </Button>
                    </Link>
                    <Link to="/register-priest" className="w-full">
                      <Button variant="hero" size="sm" className="w-full">
                        Register as Priest
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
