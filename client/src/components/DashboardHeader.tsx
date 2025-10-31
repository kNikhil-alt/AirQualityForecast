import { Cloud } from "lucide-react";
import CitySelector from "./CitySelector";

interface DashboardHeaderProps {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export default function DashboardHeader({ cities, selectedCity, onCityChange }: DashboardHeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-card px-4 md:px-8 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Cloud className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-medium" data-testid="text-app-title">AQI Monitoring Dashboard</h1>
          <p className="text-xs text-muted-foreground hidden md:block">Real-time air quality analysis and forecasting</p>
        </div>
      </div>
      <div className="w-full md:w-auto flex justify-end">
        <CitySelector cities={cities} selectedCity={selectedCity} onCityChange={onCityChange} />
      </div>
    </header>
  );
}
