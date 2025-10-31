import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

interface ForecastData {
  date: string;
  predictedAqi: number;
  category: string;
}

interface ForecastChartProps {
  data: ForecastData[];
}

const getAQIColor = (aqi: number) => {
  if (aqi <= 50) return 'hsl(var(--chart-2))';
  if (aqi <= 100) return 'hsl(var(--chart-4))';
  if (aqi <= 200) return 'hsl(30 85% 50%)';
  if (aqi <= 300) return 'hsl(0 72% 45%)';
  if (aqi <= 400) return 'hsl(280 70% 45%)';
  return 'hsl(340 75% 45%)';
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-popover-border rounded-md p-3 shadow-lg">
        <p className="text-sm font-medium">{payload[0].payload.date}</p>
        <p className="text-sm text-muted-foreground">Predicted AQI: {payload[0].value}</p>
        <p className="text-xs text-muted-foreground">{payload[0].payload.category}</p>
      </div>
    );
  }
  return null;
};

export default function ForecastChart({ data }: ForecastChartProps) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-medium mb-4" data-testid="text-forecast-title">30-Day AQI Forecast</h3>
      <p className="text-sm text-muted-foreground mb-4">Predicted air quality using LSTM model</p>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={50} stroke="hsl(var(--chart-2))" strokeDasharray="3 3" />
            <ReferenceLine y={100} stroke="hsl(var(--chart-4))" strokeDasharray="3 3" />
            <ReferenceLine y={200} stroke="hsl(0 72% 45%)" strokeDasharray="3 3" />
            <Bar dataKey="predictedAqi" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getAQIColor(entry.predictedAqi)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
