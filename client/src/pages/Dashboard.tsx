import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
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
import { Wind, Droplet, TrendingUp, Database, Heart, Baby, Users, Leaf, Activity } from "lucide-react";
import { AQIRecord, AQISummary, ForecastData } from "@shared/schema";

function getAQICategory(aqi: number): string {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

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
  const [selectedCity, setSelectedCity] = useState<string>('');

  const { data: cities = [] } = useQuery<string[]>({
    queryKey: ['/api/cities'],
  });

  const { data: summary, isLoading: summaryLoading } = useQuery<AQISummary>({
    queryKey: ['/api/city', selectedCity, 'summary'],
    enabled: !!selectedCity,
  });

  const { data: cityData = [], isLoading: dataLoading } = useQuery<AQIRecord[]>({
    queryKey: ['/api/city', selectedCity, 'data'],
    enabled: !!selectedCity,
  });

  const { data: forecast = [], isLoading: forecastLoading } = useQuery<ForecastData[]>({
    queryKey: ['/api/city', selectedCity, 'forecast'],
    enabled: !!selectedCity,
  });

  useEffect(() => {
    if (cities.length > 0 && !selectedCity) {
      setSelectedCity(cities[0]);
    }
  }, [cities, selectedCity]);

  if (!selectedCity || summaryLoading || dataLoading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader 
          cities={cities} 
          selectedCity={selectedCity} 
          onCityChange={setSelectedCity} 
        />
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <p className="text-center text-muted-foreground">Loading data...</p>
        </main>
      </div>
    );
  }

  const currentAqi = summary?.currentAqi || 0;
  const recommendations = getSensitiveGroupRecommendations(currentAqi);

  const trendData = cityData
    .filter(r => r.aqi !== null && r.aqi > 0)
    .slice(-30)
    .map(r => ({
      date: new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      aqi: r.aqi || 0,
    }));

  const latestRecord = cityData.filter(r => r.aqi !== null).slice(-1)[0];
  const pollutantData = latestRecord ? [
    { name: 'PM2.5', value: latestRecord.pm25 || 0 },
    { name: 'PM10', value: latestRecord.pm10 || 0 },
    { name: 'NO2', value: latestRecord.no2 || 0 },
    { name: 'SO2', value: latestRecord.so2 || 0 },
    { name: 'CO', value: latestRecord.co || 0 },
    { name: 'O3', value: latestRecord.o3 || 0 },
  ].filter(p => p.value > 0) : [];

  const topPollutedDays = [...cityData]
    .filter(r => r.aqi !== null && r.aqi > 0)
    .sort((a, b) => (b.aqi || 0) - (a.aqi || 0))
    .slice(0, 10)
    .map(r => ({
      date: new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      aqi: r.aqi || 0,
      category: r.aqiBucket || getAQICategory(r.aqi || 0),
    }));

  const tableData = cityData
    .filter(r => r.aqi !== null)
    .slice(-10)
    .reverse()
    .map(r => ({
      date: r.date,
      aqi: r.aqi || 0,
      pm25: r.pm25 || 0,
      pm10: r.pm10 || 0,
      no2: r.no2 || 0,
      so2: r.so2 || 0,
      co: r.co || 0,
      o3: r.o3 || 0,
      category: r.aqiBucket || getAQICategory(r.aqi || 0),
    }));

  const forecastChartData = forecast.map(f => ({
    date: new Date(f.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    predictedAqi: f.predictedAqi,
    category: f.category,
  }));

  const handleDownloadForecast = () => {
    const csvContent = forecast.map(row => 
      `${row.date},${row.predictedAqi},${row.category},"${row.recommendation}"`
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
        cities={cities} 
        selectedCity={selectedCity} 
        onCityChange={setSelectedCity} 
      />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard 
            title="Current AQI" 
            value={summary?.currentAqi.toFixed(0) || '0'} 
            icon={Wind} 
            subtitle={getAQICategory(summary?.currentAqi || 0)} 
          />
          <MetricCard 
            title="Latest PM2.5" 
            value={summary?.latestPm25.toFixed(1) || '0'} 
            icon={Droplet} 
            subtitle="μg/m³" 
          />
          <MetricCard 
            title="Dominant Pollutant" 
            value={summary?.dominantPollutant || 'N/A'} 
            icon={TrendingUp} 
          />
          <MetricCard 
            title="Data Points" 
            value={summary?.totalRecords.toLocaleString() || '0'} 
            icon={Database} 
            subtitle="Total records" 
          />
        </div>

        {trendData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <AQITrendChart data={trendData} />
            {pollutantData.length > 0 && <PollutantPieChart data={pollutantData} />}
          </div>
        )}

        {topPollutedDays.length > 0 && (
          <div className="mb-8">
            <TopPollutedDaysChart data={topPollutedDays} />
          </div>
        )}

        {tableData.length > 0 && (
          <div className="mb-8">
            <DataTable data={tableData} />
          </div>
        )}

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

        {!forecastLoading && forecastChartData.length > 0 && (
          <>
            <div className="mb-8">
              <ForecastChart data={forecastChartData} />
            </div>

            <div className="mb-8">
              <ForecastTable data={forecast} onDownload={handleDownloadForecast} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
