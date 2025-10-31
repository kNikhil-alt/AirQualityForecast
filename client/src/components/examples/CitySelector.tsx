import CitySelector from '../CitySelector';
import { useState } from 'react';

export default function CitySelectorExample() {
  const [city, setCity] = useState('Delhi');
  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'];
  
  return (
    <div className="p-8">
      <CitySelector cities={cities} selectedCity={city} onCityChange={setCity} />
    </div>
  );
}
