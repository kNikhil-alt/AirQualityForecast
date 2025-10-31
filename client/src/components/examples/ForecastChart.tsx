import ForecastChart from '../ForecastChart';

export default function ForecastChartExample() {
  const data = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    const aqi = Math.floor(50 + Math.random() * 200 + Math.sin(i / 3) * 50);
    
    let category = 'Good';
    if (aqi > 50) category = 'Satisfactory';
    if (aqi > 100) category = 'Moderate';
    if (aqi > 200) category = 'Poor';
    if (aqi > 300) category = 'Very Poor';
    if (aqi > 400) category = 'Severe';
    
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      predictedAqi: aqi,
      category
    };
  });
  
  return (
    <div className="p-8">
      <ForecastChart data={data} />
    </div>
  );
}
