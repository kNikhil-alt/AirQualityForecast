import { AQIRecord } from "@shared/schema";

export function cleanAQIData(records: AQIRecord[]): AQIRecord[] {
  const sortedRecords = [...records].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const numericFields: (keyof AQIRecord)[] = [
    'pm25', 'pm10', 'no', 'no2', 'nox', 'nh3', 
    'co', 'so2', 'o3', 'benzene', 'toluene', 'xylene', 'aqi'
  ];

  for (const field of numericFields) {
    forwardFill(sortedRecords, field);
    backwardFill(sortedRecords, field);
  }

  return sortedRecords;
}

function forwardFill(records: AQIRecord[], field: keyof AQIRecord): void {
  let lastValue: number | null = null;
  
  for (const record of records) {
    const value = record[field];
    if (value !== null && value !== undefined && typeof value === 'number') {
      lastValue = value;
    } else if (lastValue !== null) {
      (record as any)[field] = lastValue;
    }
  }
}

function backwardFill(records: AQIRecord[], field: keyof AQIRecord): void {
  let nextValue: number | null = null;
  
  for (let i = records.length - 1; i >= 0; i--) {
    const record = records[i];
    const value = record[field];
    if (value !== null && value !== undefined && typeof value === 'number') {
      nextValue = value;
    } else if (nextValue !== null) {
      (record as any)[field] = nextValue;
    }
  }
}

export function parseCSVRow(row: any): AQIRecord | null {
  try {
    const parseNumeric = (value: any): number | null => {
      if (value === '' || value === undefined || value === null) return null;
      const parsed = parseFloat(value);
      return isNaN(parsed) ? null : parsed;
    };

    return {
      city: row.City || '',
      date: row.Date || '',
      pm25: parseNumeric(row['PM2.5']),
      pm10: parseNumeric(row.PM10),
      no: parseNumeric(row.NO),
      no2: parseNumeric(row.NO2),
      nox: parseNumeric(row.NOx),
      nh3: parseNumeric(row.NH3),
      co: parseNumeric(row.CO),
      so2: parseNumeric(row.SO2),
      o3: parseNumeric(row.O3),
      benzene: parseNumeric(row.Benzene),
      toluene: parseNumeric(row.Toluene),
      xylene: parseNumeric(row.Xylene),
      aqi: parseNumeric(row.AQI),
      aqiBucket: row.AQI_Bucket || null,
    };
  } catch (error) {
    return null;
  }
}

export function getAQICategory(aqi: number): string {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

export function getHealthRecommendation(aqi: number): string {
  if (aqi <= 50) return 'Air quality is good. Outdoor activities are safe.';
  if (aqi <= 100) return 'Sensitive individuals should limit prolonged outdoor exertion.';
  if (aqi <= 200) return 'Sensitive groups should reduce outdoor activities.';
  if (aqi <= 300) return 'Everyone should limit prolonged outdoor activities.';
  if (aqi <= 400) return 'Avoid outdoor activities. Stay indoors.';
  return 'Health warning. Everyone should avoid outdoor activities.';
}
