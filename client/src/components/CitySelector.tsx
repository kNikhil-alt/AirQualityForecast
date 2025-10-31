import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin } from "lucide-react";

interface CitySelectorProps {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export default function CitySelector({ cities, selectedCity, onCityChange }: CitySelectorProps) {
  return (
    <div className="w-64">
      <label className="block text-sm font-medium mb-2" htmlFor="city-select">
        <MapPin className="inline w-4 h-4 mr-1" />
        Select City
      </label>
      <Select value={selectedCity} onValueChange={onCityChange}>
        <SelectTrigger data-testid="select-city" id="city-select">
          <SelectValue placeholder="Choose a city" />
        </SelectTrigger>
        <SelectContent>
          {cities.map((city) => (
            <SelectItem key={city} value={city} data-testid={`option-city-${city}`}>
              {city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
