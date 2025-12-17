import { useState } from "react";
import { Filter, X, ArrowUpDown, Heart, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { eventCategories, type SearchFilters, type EventCategory } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface FilterBarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  searchQuery?: string;
  searchCity?: string;
}

export function FilterBar({ filters, onFiltersChange, searchQuery, searchCity }: FilterBarProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [searchName, setSearchName] = useState("");

  const activeFiltersCount = Object.entries(filters).filter(
    ([key, value]) => value && key !== "sortBy"
  ).length;

  const updateFilter = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({ sortBy: filters.sortBy });
  };

  const saveSearchMutation = useMutation({
    mutationFn: async (name: string) => {
      await apiRequest("POST", "/api/saved-searches", {
        name,
        query: searchQuery || null,
        category: filters.category || null,
        city: searchCity || null,
        priceMin: filters.priceMin || null,
        priceMax: filters.priceMax || null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/saved-searches"] });
      toast({
        title: "Search saved",
        description: "Your search has been saved to your profile.",
      });
      setSaveDialogOpen(false);
      setSearchName("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save search. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSaveSearch = () => {
    if (!searchName.trim()) return;
    saveSearchMutation.mutate(searchName);
  };

  return (
    <div className="bg-card border rounded-lg p-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="h-4 w-4" />
          <span className="font-medium">Filters</span>
        </div>

        <Select
          value={filters.category || "all"}
          onValueChange={(value) =>
            updateFilter("category", value === "all" ? undefined : (value as EventCategory))
          }
        >
          <SelectTrigger className="w-[140px]" data-testid="select-category">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {eventCategories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min $"
            value={filters.priceMin || ""}
            onChange={(e) =>
              updateFilter("priceMin", e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-[100px]"
            data-testid="input-price-min"
          />
          <span className="text-muted-foreground">-</span>
          <Input
            type="number"
            placeholder="Max $"
            value={filters.priceMax || ""}
            onChange={(e) =>
              updateFilter("priceMax", e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-[100px]"
            data-testid="input-price-max"
          />
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
          <Select
            value={filters.sortBy || "deal"}
            onValueChange={(value) => updateFilter("sortBy", value as SearchFilters["sortBy"])}
          >
            <SelectTrigger className="w-[160px]" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deal">Best Deals</SelectItem>
              <SelectItem value="price">Lowest Price</SelectItem>
              <SelectItem value="date">Soonest Event</SelectItem>
              <SelectItem value="popularity">Most Popular</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isAuthenticated && (
          <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2" data-testid="button-save-search">
                <Heart className="h-4 w-4" />
                Save Search
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Save This Search</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Search Name</label>
                  <Input
                    placeholder="e.g., LA Concerts Under $100"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    data-testid="input-search-name"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchQuery && (
                    <Badge variant="secondary">Query: {searchQuery}</Badge>
                  )}
                  {filters.category && (
                    <Badge variant="secondary">{filters.category}</Badge>
                  )}
                  {searchCity && (
                    <Badge variant="secondary">{searchCity}</Badge>
                  )}
                  {(filters.priceMin || filters.priceMax) && (
                    <Badge variant="secondary">
                      ${filters.priceMin || 0} - ${filters.priceMax || "Any"}
                    </Badge>
                  )}
                </div>
                <Button
                  onClick={handleSaveSearch}
                  disabled={!searchName.trim() || saveSearchMutation.isPending}
                  className="w-full gap-2"
                  data-testid="button-confirm-save-search"
                >
                  <Save className="h-4 w-4" />
                  {saveSearchMutation.isPending ? "Saving..." : "Save Search"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters.category && (
            <Badge variant="secondary" className="gap-1">
              {filters.category}
              <button
                onClick={() => updateFilter("category", undefined)}
                className="ml-1 hover:text-foreground"
                data-testid="button-clear-category"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(filters.priceMin || filters.priceMax) && (
            <Badge variant="secondary" className="gap-1">
              ${filters.priceMin || 0} - ${filters.priceMax || "∞"}
              <button
                onClick={() => {
                  updateFilter("priceMin", undefined);
                  updateFilter("priceMax", undefined);
                }}
                className="ml-1 hover:text-foreground"
                data-testid="button-clear-price"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-xs"
            data-testid="button-clear-all-filters"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
