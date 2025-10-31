import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PollutantData {
  name: string;
  value: number;
}

interface PollutantPieChartProps {
  data: PollutantData[];
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(210 85% 55%)',
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-popover-border rounded-md p-3 shadow-lg">
        <p className="text-sm font-medium">{payload[0].name}</p>
        <p className="text-sm text-muted-foreground">{payload[0].value.toFixed(2)} μg/m³</p>
        <p className="text-xs text-muted-foreground">{payload[0].payload.percent}%</p>
      </div>
    );
  }
  return null;
};

export default function PollutantPieChart({ data }: PollutantPieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const dataWithPercent = data.map(item => ({
    ...item,
    percent: ((item.value / total) * 100).toFixed(1)
  }));

  return (
    <Card className="p-6">
      <h3 className="text-xl font-medium mb-4" data-testid="text-chart-title">Pollutant Composition</h3>
      <p className="text-sm text-muted-foreground mb-4">Latest date distribution</p>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataWithPercent}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} (${percent}%)`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {dataWithPercent.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry: any) => (
                <span style={{ color: 'hsl(var(--foreground))' }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
