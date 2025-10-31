import DataTable from '../DataTable';

export default function DataTableExample() {
  const data = [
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
  
  return (
    <div className="p-8">
      <DataTable data={data} />
    </div>
  );
}
