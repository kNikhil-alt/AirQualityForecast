import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown } from "lucide-react";
import { useState } from "react";

interface AQIRecord {
  date: string;
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  o3: number;
  category: string;
}

interface DataTableProps {
  data: AQIRecord[];
}

const getAQIBadgeVariant = (category: string): "default" | "secondary" | "destructive" | "outline" => {
  if (category === 'Good') return 'secondary';
  if (category === 'Moderate' || category === 'Satisfactory') return 'default';
  if (category === 'Poor' || category === 'Very Poor') return 'outline';
  return 'destructive';
};

export default function DataTable({ data }: DataTableProps) {
  const [sortColumn, setSortColumn] = useState<keyof AQIRecord>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const handleSort = (column: keyof AQIRecord) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('desc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const aVal = a[sortColumn];
    const bVal = b[sortColumn];
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return aVal.localeCompare(bVal) * multiplier;
    }
    return ((aVal as number) - (bVal as number)) * multiplier;
  });

  return (
    <Card className="p-6">
      <h3 className="text-xl font-medium mb-4" data-testid="text-table-title">AQI Data Records</h3>
      <p className="text-sm text-muted-foreground mb-4">Latest 10 rows from selected city</p>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="sticky top-0 bg-card">
            <tr className="border-b border-border">
              <th className="text-left p-3 font-medium text-sm">
                <button 
                  onClick={() => handleSort('date')} 
                  className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md"
                  data-testid="button-sort-date"
                >
                  Date <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-sm">
                <button 
                  onClick={() => handleSort('aqi')} 
                  className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md"
                  data-testid="button-sort-aqi"
                >
                  AQI <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-sm">PM2.5</th>
              <th className="text-left p-3 font-medium text-sm">PM10</th>
              <th className="text-left p-3 font-medium text-sm">NO2</th>
              <th className="text-left p-3 font-medium text-sm">SO2</th>
              <th className="text-left p-3 font-medium text-sm">CO</th>
              <th className="text-left p-3 font-medium text-sm">O3</th>
              <th className="text-left p-3 font-medium text-sm">Category</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.slice(0, 10).map((record, idx) => (
              <tr key={idx} className="border-b border-border hover-elevate" data-testid={`row-data-${idx}`}>
                <td className="p-3 text-sm font-mono">{record.date}</td>
                <td className="p-3 text-sm font-mono font-medium">{record.aqi}</td>
                <td className="p-3 text-sm font-mono">{record.pm25.toFixed(1)}</td>
                <td className="p-3 text-sm font-mono">{record.pm10.toFixed(1)}</td>
                <td className="p-3 text-sm font-mono">{record.no2.toFixed(1)}</td>
                <td className="p-3 text-sm font-mono">{record.so2.toFixed(1)}</td>
                <td className="p-3 text-sm font-mono">{record.co.toFixed(1)}</td>
                <td className="p-3 text-sm font-mono">{record.o3.toFixed(1)}</td>
                <td className="p-3 text-sm">
                  <Badge variant={getAQIBadgeVariant(record.category)} className="text-xs">
                    {record.category}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
