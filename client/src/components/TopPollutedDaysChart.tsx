import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PollutedDay {
  date: string;
  aqi: number;
  category: string;
}

interface TopPollutedDaysChartProps {
  data: PollutedDay[];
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
        <p className="text-sm text-muted-foreground">AQI: {payload[0].value}</p>
        <p className="text-xs text-muted-foreground">{payload[0].payload.category}</p>
      </div>
    );
  }
  return null;
};

export default function TopPollutedDaysChart({ data }: TopPollutedDaysChartProps) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-medium mb-4" data-testid="text-chart-title">Top 10 Most Polluted Days</h3>
      <div className="h-[500px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data} 
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              type="number"
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              type="category"
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              width={90}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="aqi" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getAQIColor(entry.aqi)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
