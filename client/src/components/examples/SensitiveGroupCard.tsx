import SensitiveGroupCard from '../SensitiveGroupCard';
import { Wind, Leaf, Users, Baby, UserCircle, Heart } from 'lucide-react';

export default function SensitiveGroupCardExample() {
  const groups = [
    {
      group: 'Asthma Patients',
      icon: Wind,
      recommendations: [
        'Keep rescue inhaler accessible at all times',
        'Limit outdoor activities during peak pollution hours',
        'Use air purifiers indoors',
        'Consult doctor if symptoms worsen'
      ],
      aqiLevel: 156
    },
    {
      group: 'People with Allergies',
      icon: Leaf,
      recommendations: [
        'Take allergy medications as prescribed',
        'Wear N95 masks when outdoors',
        'Keep windows closed',
        'Shower after outdoor activities'
      ],
      aqiLevel: 156
    },
  ];
  
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {groups.map((group, idx) => (
        <SensitiveGroupCard key={idx} {...group} />
      ))}
    </div>
  );
}
