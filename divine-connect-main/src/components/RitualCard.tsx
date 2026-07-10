import { Link } from "react-router-dom";

interface RitualCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
}

const RitualCard = ({
  id,
  name,
  image,
  description,
}: RitualCardProps) => {
  return (
    <Link
      to={`/rituals/${id}`}
      className="block bg-card rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden group border border-transparent hover:-translate-y-2 hover:border-gold/40"
    >
      <div className="relative h-48">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-gold/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-serif text-xl font-semibold text-primary-foreground group-hover:text-gold transition-colors">
            {name}
          </h3>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm text-muted-foreground line-clamp-4">
          {description}
        </p>
      </div>
    </Link>
  );
};

export default RitualCard;
