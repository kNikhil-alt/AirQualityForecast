import AQITrendChart from '../AQITrendChart';

export default function AQITrendChartExample() {
  const data = [
    { date: '2024-01-01', aqi: 45 },
    { date: '2024-01-05', aqi: 78 },
    { date: '2024-01-10', aqi: 120 },
    { date: '2024-01-15', aqi: 95 },
    { date: '2024-01-20', aqi: 156 },
    { date: '2024-01-25', aqi: 201 },
    { date: '2024-01-30', aqi: 178 },
  ];
  
  return (
    <div className="p-8">
      <AQITrendChart data={data} />
    </div>
  );
}
