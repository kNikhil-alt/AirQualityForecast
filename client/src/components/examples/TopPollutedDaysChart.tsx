import TopPollutedDaysChart from '../TopPollutedDaysChart';

export default function TopPollutedDaysChartExample() {
  const data = [
    { date: '2024-02-23', aqi: 456, category: 'Severe' },
    { date: '2024-02-14', aqi: 412, category: 'Severe' },
    { date: '2024-02-21', aqi: 398, category: 'Very Poor' },
    { date: '2024-02-02', aqi: 367, category: 'Very Poor' },
    { date: '2024-01-30', aqi: 328, category: 'Very Poor' },
    { date: '2024-02-08', aqi: 312, category: 'Very Poor' },
    { date: '2024-01-31', aqi: 298, category: 'Poor' },
    { date: '2024-02-11', aqi: 276, category: 'Poor' },
    { date: '2024-02-15', aqi: 265, category: 'Poor' },
    { date: '2024-01-29', aqi: 245, category: 'Poor' },
  ];
  
  return (
    <div className="p-8">
      <TopPollutedDaysChart data={data} />
    </div>
  );
}
