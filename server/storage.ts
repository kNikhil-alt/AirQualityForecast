import { type AQIRecord, type CityData, type AQISummary } from "@shared/schema";

export interface IStorage {
  storeAQIData(records: AQIRecord[]): Promise<void>;
  getCities(): Promise<string[]>;
  getCityData(city: string): Promise<AQIRecord[]>;
  getCitySummary(city: string): Promise<AQISummary | null>;
  clearData(): Promise<void>;
}

export class MemStorage implements IStorage {
  private aqiData: Map<string, AQIRecord[]>;

  constructor() {
    this.aqiData = new Map();
  }

  async storeAQIData(records: AQIRecord[]): Promise<void> {
    this.aqiData.clear();
    
    const cityMap = new Map<string, AQIRecord[]>();
    for (const record of records) {
      if (!cityMap.has(record.city)) {
        cityMap.set(record.city, []);
      }
      cityMap.get(record.city)!.push(record);
    }

    for (const [city, cityRecords] of Array.from(cityMap.entries())) {
      cityRecords.sort((a: AQIRecord, b: AQIRecord) => new Date(a.date).getTime() - new Date(b.date).getTime());
      this.aqiData.set(city, cityRecords);
    }
  }

  async getCities(): Promise<string[]> {
    return Array.from(this.aqiData.keys()).sort();
  }

  async getCityData(city: string): Promise<AQIRecord[]> {
    return this.aqiData.get(city) || [];
  }

  async getCitySummary(city: string): Promise<AQISummary | null> {
    const records = this.aqiData.get(city);
    if (!records || records.length === 0) {
      return null;
    }

    const validRecords = records.filter(r => r.aqi !== null);
    if (validRecords.length === 0) {
      return null;
    }

    const latestRecord = validRecords[validRecords.length - 1];
    
    const pollutants = {
      'PM2.5': latestRecord.pm25 || 0,
      'PM10': latestRecord.pm10 || 0,
      'NO2': latestRecord.no2 || 0,
      'SO2': latestRecord.so2 || 0,
      'CO': latestRecord.co || 0,
      'O3': latestRecord.o3 || 0,
    };

    const dominantPollutant = Object.entries(pollutants)
      .reduce((max, [name, value]) => value > max.value ? { name, value } : max, { name: 'PM2.5', value: 0 })
      .name;

    return {
      currentAqi: latestRecord.aqi || 0,
      latestPm25: latestRecord.pm25 || 0,
      dominantPollutant,
      totalRecords: records.length,
      latestDate: latestRecord.date,
    };
  }

  async clearData(): Promise<void> {
    this.aqiData.clear();
  }
}

export const storage = new MemStorage();
