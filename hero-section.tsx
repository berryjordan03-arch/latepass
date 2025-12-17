import { useState } from "react";
import { Search, MapPin, Calendar, TrendingDown, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroBg from "@assets/generated_images/excited_concert_crowd_with_lights.png";

interface HeroSearchProps {
  onSearch: (query: string, city: string) => void;
}

export function HeroSection({ onSearch }: HeroSearchProps) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, city);
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-12 md:py-20 text-center">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
          Stop Overpaying for Tickets
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Compare prices across official venues and resellers. See the real cost and avoid scalper markups.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg rounded-lg p-4 md:p-6 max-w-3xl mx-auto border border-white/20"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70" />
              <Input
                type="search"
                placeholder="Search events, artists, or teams..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 h-12"
                data-testid="input-search-query"
              />
            </div>
            <div className="relative flex-1 md:max-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70" />
              <Input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 h-12"
                data-testid="input-search-city"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-12 px-8"
              data-testid="button-search-submit"
            >
              Find Tickets
            </Button>
          </div>
        </form>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80">
          <div className="flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-green-400" />
            <span className="text-sm md:text-base">
              <strong className="text-white">$2.4M</strong> saved this month
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-400" />
            <span className="text-sm md:text-base">
              <strong className="text-white">100%</strong> verified sellers
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-400" />
            <span className="text-sm md:text-base">
              <strong className="text-white">50K+</strong> users trust us
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
