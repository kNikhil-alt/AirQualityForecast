import PollutantPieChart from '../PollutantPieChart';

export default function PollutantPieChartExample() {
  const data = [
    { name: 'PM2.5', value: 45.2 },
    { name: 'PM10', value: 78.5 },
    { name: 'NO2', value: 32.1 },
    { name: 'SO2', value: 15.7 },
    { name: 'CO', value: 8.3 },
    { name: 'O3', value: 52.9 },
  ];
  
  return (
    <div className="p-8">
      <PollutantPieChart data={data} />
    </div>
  );
}
