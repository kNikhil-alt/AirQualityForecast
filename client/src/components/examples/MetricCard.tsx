import MetricCard from '../MetricCard';
import { Wind, Droplet, TrendingUp, Database } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard title="Current AQI" value="156" icon={Wind} subtitle="Moderate" />
      <MetricCard title="Latest PM2.5" value="45.2" icon={Droplet} subtitle="μg/m³" />
      <MetricCard title="Dominant Pollutant" value="PM10" icon={TrendingUp} />
      <MetricCard title="Data Points" value="1,234" icon={Database} subtitle="Total records" />
    </div>
  );
}
