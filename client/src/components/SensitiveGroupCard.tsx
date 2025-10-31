import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SensitiveGroupCardProps {
  group: string;
  icon: LucideIcon;
  recommendations: string[];
  aqiLevel: number;
}

const getAQICategory = (aqi: number): string => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
};

const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    'Good': 'bg-green-500/10 text-green-700 dark:text-green-400',
    'Satisfactory': 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    'Moderate': 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    'Poor': 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
    'Very Poor': 'bg-red-500/10 text-red-700 dark:text-red-400',
    'Severe': 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
  };
  return colors[category] || '';
};

export default function SensitiveGroupCard({ group, icon: Icon, recommendations, aqiLevel }: SensitiveGroupCardProps) {
  const category = getAQICategory(aqiLevel);
  const colorClass = getCategoryColor(category);

  return (
    <Card className="p-6 min-h-[240px] hover-elevate">
      <div className="flex items-start gap-3 mb-4">
        <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-medium mb-1" data-testid={`text-group-${group.toLowerCase().replace(/\s+/g, '-')}`}>
            {group}
          </h4>
          <Badge variant="outline" className="text-xs">
            {category} - AQI {aqiLevel}
          </Badge>
        </div>
      </div>
      <ul className="space-y-2">
        {recommendations.map((rec, idx) => (
          <li key={idx} className="text-sm text-muted-foreground flex gap-2">
            <span className="text-primary mt-1">•</span>
            <span>{rec}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
