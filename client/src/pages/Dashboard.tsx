import { useState } from "react";
import DashboardHeader from "@/components/DashboardHeader";
import MetricCard from "@/components/MetricCard";
import AQITrendChart from "@/components/AQITrendChart";
import PollutantPieChart from "@/components/PollutantPieChart";
import TopPollutedDaysChart from "@/components/TopPollutedDaysChart";
import DataTable from "@/components/DataTable";
import HealthAdvisoryTable from "@/components/HealthAdvisoryTable";
import SensitiveGroupCard from "@/components/SensitiveGroupCard";
import ForecastChart from "@/components/ForecastChart";
import ForecastTable from "@/components/ForecastTable";
import { Wind, Droplet, TrendingUp, Database, Heart, Baby, Users, Leaf, UserCircle, Activity } from "lucide-react";

//todo: remove mock functionality - replace with real data from CSV upload
const mockCities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Ahmedabad', 'Pune', 'Hyderabad'];

const mockTrendData = [
  { date: '2024-01-01', aqi: 45 },
  { date: '2024-01-05', aqi: 78 },
  { date: '2024-01-10', aqi: 120 },
  { date: '2024-01-15', aqi: 95 },
  { date: '2024-01-20', aqi: 156 },
  { date: '2024-01-25', aqi: 201 },
  { date: '2024-01-30', aqi: 178 },
  { date: '2024-02-04', aqi: 145 },
  { date: '2024-02-09', aqi: 112 },
  { date: '2024-02-14', aqi: 89 },
];

const mockPollutantData = [
  { name: 'PM2.5', value: 45.2 },
  { name: 'PM10', value: 78.5 },
  { name: 'NO2', value: 32.1 },
  { name: 'SO2', value: 15.7 },
  { name: 'CO', value: 8.3 },
  { name: 'O3', value: 52.9 },
];

const mockTopPollutedDays = [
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

const mockTableData = [
  { date: '2024-01-30', aqi: 328, pm25: 178.3, pm10: 235.6, no2: 35.3, so2: 55.0, co: 54.6, o3: 107.4, category: 'Very Poor' },
  { date: '2024-01-29', aqi: 209, pm25: 83.1, pm10: 142.8, no2: 28.7, so2: 49.5, co: 6.9, o3: 59.8, category: 'Poor' },
  { date: '2024-01-28', aqi: 156, pm25: 73.2, pm10: 128.4, no2: 21.1, so2: 36.5, co: 5.7, o3: 62.4, category: 'Moderate' },
  { date: '2024-01-27', aqi: 98, pm25: 45.6, pm10: 87.3, no2: 21.7, so2: 43.3, co: 2.2, o3: 41.1, category: 'Satisfactory' },
  { date: '2024-01-26', aqi: 78, pm25: 32.1, pm10: 65.2, no2: 21.2, so2: 43.7, co: 2.3, o3: 39.8, category: 'Satisfactory' },
  { date: '2024-01-25', aqi: 112, pm25: 58.4, pm10: 98.7, no2: 20.4, so2: 58.4, co: 1.4, o3: 39.3, category: 'Moderate' },
  { date: '2024-01-24', aqi: 87, pm25: 38.9, pm10: 72.1, no2: 20.4, so2: 40.1, co: 2.0, o3: 32.5, category: 'Satisfactory' },
  { date: '2024-01-23', aqi: 134, pm25: 65.2, pm10: 115.3, no2: 28.0, so2: 39.2, co: 22.5, o3: 32.9, category: 'Moderate' },
  { date: '2024-01-22', aqi: 92, pm25: 42.3, pm10: 78.5, no2: 17.5, so2: 23.7, co: 9.1, o3: 42.2, category: 'Satisfactory' },
  { date: '2024-01-21', aqi: 178, pm25: 89.2, pm10: 156.8, no2: 33.6, so2: 106.9, co: 9.5, o3: 48.8, category: 'Moderate' },
];

const getRecommendation = (aqi: number) => {
  if (aqi <= 50) return 'Air quality is good. Outdoor activities are safe.';
  if (aqi <= 100) return 'Sensitive individuals should limit prolonged outdoor exertion.';
  if (aqi <= 200) return 'Sensitive groups should reduce outdoor activities.';
  if (aqi <= 300) return 'Everyone should limit prolonged outdoor activities.';
  if (aqi <= 400) return 'Avoid outdoor activities. Stay indoors.';
  return 'Health warning. Everyone should avoid outdoor activities.';
};

const mockForecastData = Array.from({ length: 30 }, (_, i) => {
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
    category,
    recommendation: getRecommendation(aqi)
  };
});

const mockForecastTableData = Array.from({ length: 30 }, (_, i) => {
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

const getSensitiveGroupRecommendations = (aqi: number) => {
  if (aqi <= 100) {
    return {
      asthma: ['Monitor symptoms regularly', 'Continue normal activities', 'Keep inhaler accessible', 'Stay hydrated'],
      allergies: ['Take medications as prescribed', 'Outdoor activities are safe', 'Monitor pollen counts', 'Maintain indoor air quality'],
      sinus: ['Continue regular activities', 'Use saline rinses if needed', 'Stay hydrated', 'Monitor symptoms'],
      children: ['Normal outdoor play is safe', 'Encourage physical activity', 'Monitor for any discomfort', 'Stay hydrated during activities'],
      elderly: ['Regular activities are safe', 'Take breaks as needed', 'Stay hydrated', 'Monitor overall health'],
      pregnant: ['Normal activities are safe', 'Maintain regular exercise', 'Stay hydrated', 'Consult doctor if concerned'],
    };
  } else if (aqi <= 200) {
    return {
      asthma: ['Keep rescue inhaler accessible', 'Limit outdoor activities during peak hours', 'Use air purifiers indoors', 'Consult doctor if symptoms worsen'],
      allergies: ['Take allergy medications as prescribed', 'Wear N95 masks when outdoors', 'Keep windows closed', 'Shower after outdoor activities'],
      sinus: ['Use saline rinses frequently', 'Limit outdoor exposure', 'Keep indoor air clean', 'Monitor for infection signs'],
      children: ['Reduce outdoor playtime', 'Schedule activities in early morning', 'Watch for breathing difficulties', 'Encourage indoor activities'],
      elderly: ['Limit strenuous outdoor activities', 'Stay indoors during peak pollution', 'Monitor cardiovascular health', 'Use air purifiers at home'],
      pregnant: ['Reduce outdoor exposure', 'Avoid strenuous activities', 'Use air purifiers indoors', 'Consult healthcare provider'],
    };
  } else {
    return {
      asthma: ['Avoid all outdoor activities', 'Stay indoors with air purifiers', 'Have emergency medications ready', 'Contact doctor immediately if needed'],
      allergies: ['Stay indoors completely', 'Use high-quality air purifiers', 'Take maximum prescribed medications', 'Seal windows and doors'],
      sinus: ['Avoid outdoor exposure', 'Use air purifiers continuously', 'Take prescribed medications', 'Seek medical help if severe'],
      children: ['Keep children indoors', 'Avoid all outdoor activities', 'Monitor breathing closely', 'Have emergency contacts ready'],
      elderly: ['Remain indoors', 'Minimize physical exertion', 'Monitor vital signs', 'Have emergency plan ready'],
      pregnant: ['Stay indoors completely', 'Avoid all physical exertion', 'Use air purifiers', 'Contact healthcare provider'],
    };
  }
};

export default function Dashboard() {
  const [selectedCity, setSelectedCity] = useState('Delhi');
  
  //todo: remove mock functionality - this should be the actual current AQI from data
  const currentAqi = 156;
  const recommendations = getSensitiveGroupRecommendations(currentAqi);

  const handleDownloadForecast = () => {
    //todo: remove mock functionality - implement actual CSV download
    console.log('Download forecast CSV');
    const csvContent = mockForecastTableData.map(row => 
      `${row.date},${row.predictedAqi},${row.category},${row.recommendation}`
    ).join('\n');
    const blob = new Blob([`Date,Predicted AQI,Category,Recommendation\n${csvContent}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aqi_forecast_${selectedCity}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader 
        cities={mockCities} 
        selectedCity={selectedCity} 
        onCityChange={setSelectedCity} 
      />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard title="Current AQI" value="156" icon={Wind} subtitle="Moderate" />
          <MetricCard title="Latest PM2.5" value="45.2" icon={Droplet} subtitle="μg/m³" />
          <MetricCard title="Dominant Pollutant" value="PM10" icon={TrendingUp} />
          <MetricCard title="Data Points" value="1,234" icon={Database} subtitle="Total records" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <AQITrendChart data={mockTrendData} />
          <PollutantPieChart data={mockPollutantData} />
        </div>

        <div className="mb-8">
          <TopPollutedDaysChart data={mockTopPollutedDays} />
        </div>

        <div className="mb-8">
          <DataTable data={mockTableData} />
        </div>

        <div className="mb-8">
          <HealthAdvisoryTable />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-medium mb-6" data-testid="text-sensitive-groups-title">
            Health Recommendations for Sensitive Groups
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SensitiveGroupCard 
              group="Asthma Patients" 
              icon={Wind} 
              recommendations={recommendations.asthma}
              aqiLevel={currentAqi}
            />
            <SensitiveGroupCard 
              group="People with Allergies" 
              icon={Leaf} 
              recommendations={recommendations.allergies}
              aqiLevel={currentAqi}
            />
            <SensitiveGroupCard 
              group="Sinus Sufferers" 
              icon={Activity} 
              recommendations={recommendations.sinus}
              aqiLevel={currentAqi}
            />
            <SensitiveGroupCard 
              group="Children" 
              icon={Baby} 
              recommendations={recommendations.children}
              aqiLevel={currentAqi}
            />
            <SensitiveGroupCard 
              group="Elderly" 
              icon={Users} 
              recommendations={recommendations.elderly}
              aqiLevel={currentAqi}
            />
            <SensitiveGroupCard 
              group="Pregnant Women" 
              icon={Heart} 
              recommendations={recommendations.pregnant}
              aqiLevel={currentAqi}
            />
          </div>
        </div>

        <div className="mb-8">
          <ForecastChart data={mockForecastData} />
        </div>

        <div className="mb-8">
          <ForecastTable data={mockForecastTableData} onDownload={handleDownloadForecast} />
        </div>
      </main>
    </div>
  );
}
