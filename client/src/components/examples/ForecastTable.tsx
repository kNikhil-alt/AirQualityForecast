import ForecastTable from '../ForecastTable';

export default function ForecastTableExample() {
  const getRecommendation = (aqi: number) => {
    if (aqi <= 50) return 'Air quality is good. Outdoor activities are safe.';
    if (aqi <= 100) return 'Sensitive individuals should limit prolonged outdoor exertion.';
    if (aqi <= 200) return 'Sensitive groups should reduce outdoor activities.';
    if (aqi <= 300) return 'Everyone should limit prolonged outdoor activities.';
    if (aqi <= 400) return 'Avoid outdoor activities. Stay indoors.';
    return 'Health warning. Everyone should avoid outdoor activities.';
  };
  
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
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      predictedAqi: aqi,
      category,
      recommendation: getRecommendation(aqi)
    };
  });
  
  return (
    <div className="p-8">
      <ForecastTable 
        data={data} 
        onDownload={() => console.log('Download forecast CSV')} 
      />
    </div>
  );
}
