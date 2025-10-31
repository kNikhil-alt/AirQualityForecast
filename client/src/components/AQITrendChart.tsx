import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface AQIDataPoint {
  date: string;
  aqi: number;
}

interface AQITrendChartProps {
  data: AQIDataPoint[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-popover-border rounded-md p-3 shadow-lg">
        <p className="text-sm font-medium">{payload[0].payload.date}</p>
        <p className="text-sm text-muted-foreground">AQI: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function AQITrendChart({ data }: AQITrendChartProps) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-medium mb-4" data-testid="text-chart-title">AQI Trend Over Time</h3>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={50} stroke="hsl(var(--chart-2))" strokeDasharray="3 3" label="Good" />
            <ReferenceLine y={100} stroke="hsl(var(--chart-4))" strokeDasharray="3 3" label="Moderate" />
            <ReferenceLine y={200} stroke="hsl(var(--destructive))" strokeDasharray="3 3" label="Poor" />
            <Line 
              type="monotone" 
              dataKey="aqi" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--primary))', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
