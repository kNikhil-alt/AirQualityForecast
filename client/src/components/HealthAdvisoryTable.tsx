import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Info, AlertTriangle, AlertCircle, XCircle } from "lucide-react";

const advisoryData = [
  {
    category: 'Good',
    range: '0-50',
    color: 'bg-green-500',
    advice: 'Air quality is satisfactory. Outdoor activities are safe for everyone.',
    icon: Info,
  },
  {
    category: 'Satisfactory',
    range: '51-100',
    color: 'bg-blue-500',
    advice: 'Air quality is acceptable. Sensitive individuals should consider limiting prolonged outdoor exertion.',
    icon: Info,
  },
  {
    category: 'Moderate',
    range: '101-200',
    color: 'bg-yellow-500',
    advice: 'Sensitive groups may experience health effects. General public is less likely to be affected.',
    icon: AlertTriangle,
  },
  {
    category: 'Poor',
    range: '201-300',
    color: 'bg-orange-500',
    advice: 'Everyone may begin to experience health effects. Sensitive groups should avoid prolonged outdoor activities.',
    icon: AlertCircle,
  },
  {
    category: 'Very Poor',
    range: '301-400',
    color: 'bg-red-500',
    advice: 'Health alert: everyone may experience serious health effects. Outdoor activities should be limited.',
    icon: XCircle,
  },
  {
    category: 'Severe',
    range: '401-500',
    color: 'bg-purple-600',
    advice: 'Health warning of emergency conditions. Everyone should avoid outdoor activities and stay indoors.',
    icon: XCircle,
  },
];

export default function HealthAdvisoryTable() {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-medium mb-4" data-testid="text-advisory-title">AQI Health Advisory Guide</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Understand what different AQI levels mean for your health
      </p>
      <div className="space-y-4">
        {advisoryData.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.category} 
              className="flex gap-4 p-4 rounded-lg border border-border hover-elevate"
              data-testid={`card-advisory-${item.category.toLowerCase()}`}
            >
              <div className={`w-1 rounded-full ${item.color}`} />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <h4 className="font-medium">{item.category}</h4>
                  <Badge variant="outline" className="text-xs font-mono">
                    {item.range}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{item.advice}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
