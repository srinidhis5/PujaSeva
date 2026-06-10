import { MapPin, Clock, CheckCircle, Phone, MessageCircle, ExternalLink, Video } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Link } from "react-router-dom";

interface PriestCardProps {
  id: string;
  name: string;
  image: string;
  location: string;
  address?: string;
  distance: string;
  experience: string;
  specialties: string[];
  serviceModes?: string[];
  priceRange: string;
  available: boolean;
  bio: string;
  phone: string;
  onBook: () => void;
}

const PriestCard = ({
  id,
  name,
  image,
  location,
  address,
  distance,
  experience,
  specialties,
  serviceModes = ["In Person", "Virtual"],
  available,
  bio,
  phone,
  onBook,
}: PriestCardProps) => {
  const digits = id.match(/\d+/g)?.join("") || "1";
  const priestNumber = `PS-${digits.padStart(4, "0").slice(-4)}`;
  const mapAddress = address || location;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;
  const phoneDigits = phone.replace(/\D/g, "");
  const whatsappNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;

  return (
    <div className="bg-card rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden group border border-transparent hover:-translate-y-2 hover:border-saffron/30">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {available && (
          <div className="absolute top-3 right-3">
            <Badge variant="success" className="flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Available
            </Badge>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-xs font-semibold text-saffron mb-1">
              Unique No. {priestNumber}
            </div>
            <Link to={`/priest/${id}`}>
              <h3 className="font-serif text-xl font-semibold text-foreground hover:text-saffron transition-colors">
                {name}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground">{experience} experience</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{distance} away</span>
          </div>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {serviceModes.map((mode) => (
            <Badge key={mode} variant={mode === "Virtual" ? "gold" : "saffron"} className="flex items-center gap-1">
              {mode === "Virtual" ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
              {mode}
            </Badge>
          ))}
        </div>
        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className="mb-3 flex items-start gap-2 rounded-xl bg-muted/50 p-3 text-sm text-foreground transition-colors hover:bg-muted"
        >
          <MapPin className="mt-0.5 w-4 h-4 text-saffron" />
          <span className="flex-1">{mapAddress}</span>
          <ExternalLink className="w-4 h-4 text-muted-foreground" />
        </a>
        <div className="mb-4 grid grid-cols-2 gap-2">
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-saffron/30 px-3 py-2 text-sm font-semibold text-saffron transition-all hover:bg-saffron hover:text-primary-foreground"
          >
            <Phone className="w-4 h-4" />
            Call
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-600/30 px-3 py-2 text-sm font-semibold text-green-700 transition-all hover:bg-green-600 hover:text-white"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{bio}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {specialties.slice(0, 3).map((specialty) => (
            <Badge key={specialty} variant="saffron">
              {specialty}
            </Badge>
          ))}
          {specialties.length > 3 && (
            <Badge variant="outline">+{specialties.length - 3}</Badge>
          )}
        </div>

        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="flex-1 hover:scale-[1.02]" asChild>
            <Link to={`/priest/${id}`}>View Profile</Link>
          </Button>
          <Button variant="hero" size="sm" className="flex-1 hover:scale-[1.02]" onClick={onBook}>
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PriestCard;
