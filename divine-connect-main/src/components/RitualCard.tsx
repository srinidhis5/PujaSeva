import { Clock, IndianRupee } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Link } from "react-router-dom";

interface RitualCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  duration: string;
  priceRange: string;
  category: string;
  popularity: "High" | "Medium" | "Low";
  homePreview?: boolean;
}

const RitualCard = ({
  id,
  name,
  image,
  description,
  duration,
  priceRange,
  category,
  popularity,
  homePreview = false,
}: RitualCardProps) => {
  const popularityColor = {
    High: "saffron",
    Medium: "gold",
    Low: "outline",
  } as const;

  return (
    <div className="bg-card rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden group border border-transparent hover:-translate-y-2 hover:border-gold/40">
      <div className="relative h-48">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-gold/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-3 left-3 right-3">
          {!homePreview && (
            <Badge variant={popularityColor[popularity]} className="mb-2">
              {popularity} Demand
            </Badge>
          )}
          <h3 className="font-serif text-xl font-semibold text-primary-foreground group-hover:text-gold transition-colors">
            {name}
          </h3>
        </div>
      </div>

      <div className="p-5">
        {!homePreview && (
          <Badge variant="maroon" className="mb-3">
            {category}
          </Badge>
        )}
        <p className={`text-sm text-muted-foreground ${homePreview ? "line-clamp-4" : "mb-4 line-clamp-2"}`}>
          {description}
        </p>

        {!homePreview && (
          <>
            <div className="flex items-center gap-4 mb-5 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{duration}</span>
              </div>
              <div className="flex items-center gap-1 text-primary font-medium">
                <IndianRupee className="w-4 h-4" />
                <span>{priceRange}</span>
              </div>
            </div>

            <Button variant="outline" className="w-full hover:scale-[1.02]" asChild>
              <Link to={`/rituals/${id}`}>View Details & Materials</Link>
            </Button>
          </>
        )}
        {homePreview && (
          <div className="mt-4">
            <Link to={`/rituals/${id}`} className="text-sm font-semibold text-saffron hover:text-primary">
              Read full details
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default RitualCard;
