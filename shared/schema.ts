import { z } from "zod";

export const aqiRecordSchema = z.object({
  city: z.string(),
  date: z.string(),
  pm25: z.number().nullable(),
  pm10: z.number().nullable(),
  no: z.number().nullable(),
  no2: z.number().nullable(),
  nox: z.number().nullable(),
  nh3: z.number().nullable(),
  co: z.number().nullable(),
  so2: z.number().nullable(),
  o3: z.number().nullable(),
  benzene: z.number().nullable(),
  toluene: z.number().nullable(),
  xylene: z.number().nullable(),
  aqi: z.number().nullable(),
  aqiBucket: z.string().nullable(),
});

export type AQIRecord = z.infer<typeof aqiRecordSchema>;

export interface CityData {
  city: string;
  records: AQIRecord[];
}

export interface AQISummary {
  currentAqi: number;
  latestPm25: number;
  dominantPollutant: string;
  totalRecords: number;
  latestDate: string;
}

export interface ForecastData {
  date: string;
  predictedAqi: number;
  category: string;
  recommendation: string;
}
