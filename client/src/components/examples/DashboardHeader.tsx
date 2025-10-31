import DashboardHeader from '../DashboardHeader';
import { useState } from 'react';

export default function DashboardHeaderExample() {
  const [city, setCity] = useState('Delhi');
  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'];
  
  return (
    <DashboardHeader cities={cities} selectedCity={city} onCityChange={setCity} />
  );
}
