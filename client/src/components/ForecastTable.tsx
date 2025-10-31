import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface ForecastRow {
  date: string;
  predictedAqi: number;
  category: string;
  recommendation: string;
}

interface ForecastTableProps {
  data: ForecastRow[];
  onDownload: () => void;
}

const getAQIBadgeVariant = (category: string): "default" | "secondary" | "destructive" | "outline" => {
  if (category === 'Good') return 'secondary';
  if (category === 'Moderate' || category === 'Satisfactory') return 'default';
  if (category === 'Poor' || category === 'Very Poor') return 'outline';
  return 'destructive';
};

export default function ForecastTable({ data, onDownload }: ForecastTableProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-medium" data-testid="text-forecast-table-title">Forecast Details</h3>
          <p className="text-sm text-muted-foreground mt-1">30-day predictions with health recommendations</p>
        </div>
        <Button onClick={onDownload} variant="outline" data-testid="button-download-forecast">
          <Download className="w-4 h-4 mr-2" />
          Download CSV
        </Button>
      </div>
      <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
        <table className="w-full">
          <thead className="sticky top-0 bg-card border-b border-border">
            <tr>
              <th className="text-left p-3 font-medium text-sm">Date</th>
              <th className="text-left p-3 font-medium text-sm">Predicted AQI</th>
              <th className="text-left p-3 font-medium text-sm">Category</th>
              <th className="text-left p-3 font-medium text-sm">Recommended Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="border-b border-border hover-elevate" data-testid={`row-forecast-${idx}`}>
                <td className="p-3 text-sm font-mono">{row.date}</td>
                <td className="p-3 text-sm font-mono font-medium">{row.predictedAqi}</td>
                <td className="p-3 text-sm">
                  <Badge variant={getAQIBadgeVariant(row.category)} className="text-xs">
                    {row.category}
                  </Badge>
                </td>
                <td className="p-3 text-sm text-muted-foreground">{row.recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
