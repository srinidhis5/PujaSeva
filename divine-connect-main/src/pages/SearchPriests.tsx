import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PriestCard from "@/components/PriestCard";
import BookingModal from "@/components/BookingModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  SlidersHorizontal,
  X,
  IndianRupee
} from "lucide-react";
import { usePriests } from "@/lib/priests";
import type { Priest } from "@/types/priest";

const ritualTypes = [
  "All Rituals",
  "Sri Ganesh",
  "Sri Satyanarayana",
  "Griha Pravesh",
  "Sri Navagraha",
  "Ayush Homam",
  "Upanayanam",
  "Naamkaran",
  "Vidyarambham",
  "Vivah",
  "Shashtiabdapoorthi",
  "Sathabhishekam",
];

const priceRanges = [
  { label: "All Prices", value: "all" },
  { label: "Under Rs. 3,000", value: "low" },
  { label: "Rs. 3,000 - Rs. 10,000", value: "medium" },
  { label: "Above Rs. 10,000", value: "high" },
];

const distanceOptions = [
  { label: "Any Distance", value: "all" },
  { label: "Within 2 km", value: "2" },
  { label: "Within 5 km", value: "5" },
  { label: "Within 10 km", value: "10" },
];

const serviceModeOptions = ["All Modes", "In Person", "Virtual"];

const SearchPriests = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [selectedRitual, setSelectedRitual] = useState("All Rituals");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedDistance, setSelectedDistance] = useState("all");
  const [selectedServiceMode, setSelectedServiceMode] = useState("All Modes");
  const [showFilters, setShowFilters] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPriest, setSelectedPriest] = useState<Priest | null>(null);
  const { data: priests = [], isLoading, isError } = usePriests();

  const handleBookPriest = (priest: Priest) => {
    setSelectedPriest(priest);
    setBookingModalOpen(true);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setLocation("");
    setSelectedRitual("All Rituals");
    setSelectedPrice("all");
    setSelectedDistance("all");
    setSelectedServiceMode("All Modes");
  };

  const hasActiveFilters = 
    searchQuery || 
    location || 
    selectedRitual !== "All Rituals" || 
    selectedPrice !== "all" || 
    selectedDistance !== "all" ||
    selectedServiceMode !== "All Modes";

  const getLowestPrice = (priceRange: string) => {
    const match = priceRange.replace(/,/g, "").match(/\d+/);
    return match ? Number(match[0]) : 0;
  };

  const filteredPriests = priests.filter((priest) => {
    const query = searchQuery.trim().toLowerCase();
    const locationQuery = location.trim().toLowerCase();
    const matchesQuery =
      !query ||
      priest.name.toLowerCase().includes(query) ||
      priest.specialties.some((specialty) => specialty.toLowerCase().includes(query)) ||
      priest.bio.toLowerCase().includes(query);
    const matchesLocation =
      !locationQuery || priest.location.toLowerCase().includes(locationQuery);
    const matchesRitual =
      selectedRitual === "All Rituals" ||
      priest.specialties.some((specialty) =>
        specialty.toLowerCase().includes(selectedRitual.toLowerCase()),
      );
    const lowestPrice = getLowestPrice(priest.priceRange);
    const matchesPrice =
      selectedPrice === "all" ||
      (selectedPrice === "low" && lowestPrice > 0 && lowestPrice < 3000) ||
      (selectedPrice === "medium" && lowestPrice >= 3000 && lowestPrice <= 10000) ||
      (selectedPrice === "high" && lowestPrice > 10000);
    const distanceValue = Number(priest.distance.match(/\d+(\.\d+)?/)?.[0] ?? 0);
    const matchesDistance =
      selectedDistance === "all" ||
      distanceValue === 0 ||
      distanceValue <= Number(selectedDistance);
    const modes = priest.serviceModes?.length ? priest.serviceModes : ["In Person", "Virtual"];
    const matchesServiceMode =
      selectedServiceMode === "All Modes" || modes.includes(selectedServiceMode);

    return matchesQuery && matchesLocation && matchesRitual && matchesPrice && matchesDistance && matchesServiceMode;
  });

  return (
    <div className="min-h-screen alive-page bg-background">
      <Header />

      <main className="py-8 relative z-10">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
              Find a Priest
            </h1>
            <p className="text-muted-foreground">
              Search and filter to find the perfect priest for your ceremony
            </p>
          </div>

          {/* Search & Filters */}
          <div className="bg-card rounded-2xl shadow-card p-4 md:p-6 mb-8">
            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-muted rounded-xl">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name or specialty..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-xl md:w-64">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Your location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button
                variant="outline"
                className="md:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
            </div>

            {/* Filter Options */}
            <div className={`space-y-4 ${showFilters ? "block" : "hidden md:block"}`}>
              {/* Ritual Type */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Ritual Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {ritualTypes.map((ritual) => (
                    <button
                      key={ritual}
                      onClick={() => setSelectedRitual(ritual)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedRitual === ritual
                          ? "gradient-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {ritual}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Service Mode
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceModeOptions.map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setSelectedServiceMode(mode)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedServiceMode === mode
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <IndianRupee className="w-4 h-4 inline mr-1" />
                    Price Range
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((price) => (
                      <button
                        key={price.value}
                        onClick={() => setSelectedPrice(price.value)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedPrice === price.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {price.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Distance */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Distance
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {distanceOptions.map((distance) => (
                      <button
                        key={distance.value}
                        onClick={() => setSelectedDistance(distance.value)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedDistance === distance.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {distance.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <div className="flex justify-end">
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4" />
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Showing</span>
              <Badge variant="saffron">{filteredPriests.length} priests</Badge>
            </div>
            <select className="bg-muted px-4 py-2 rounded-lg text-sm outline-none text-foreground">
              <option>Sort by: Recommended</option>
              <option>Sort by: Rating</option>
              <option>Sort by: Distance</option>
              <option>Sort by: Price (Low to High)</option>
              <option>Sort by: Price (High to Low)</option>
            </select>
          </div>

          {/* Results Grid */}
          {isError && (
            <div className="bg-card rounded-2xl shadow-card p-6 mb-6 text-muted-foreground">
              We could not reach the backend right now, so the sample priest profile is shown when available.
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading && (
              <p className="text-muted-foreground">Loading registered priests...</p>
            )}
            {!isLoading && filteredPriests.map((priest) => (
              <PriestCard
                key={priest.id}
                {...priest}
                onBook={() => handleBookPriest(priest)}
              />
            ))}
          </div>

          {!isLoading && filteredPriests.length === 0 && (
            <div className="bg-card rounded-2xl shadow-card p-6 mt-6 text-muted-foreground">
              No priests match the selected filters. Try another puja category or clear filters.
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Priests
            </Button>
          </div>
        </div>
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        priest={selectedPriest}
      />
    </div>
  );
};

export default SearchPriests;
