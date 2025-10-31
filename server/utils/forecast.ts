import { AQIRecord, ForecastData } from "@shared/schema";
import { getAQICategory, getHealthRecommendation } from "./dataProcessing";

export function generateForecast(records: AQIRecord[], days: number = 30): ForecastData[] {
  const validRecords = records.filter(r => r.aqi !== null && r.aqi > 0);
  
  if (validRecords.length < 7) {
    return generateSimpleForecast(validRecords, days);
  }

  const recent = validRecords.slice(-60);
  
  const movingAverage = calculateMovingAverage(recent.map(r => r.aqi!), 7);
  const trend = calculateTrend(movingAverage);
  
  const lastDate = new Date(validRecords[validRecords.length - 1].date);
  const forecasts: ForecastData[] = [];
  
  let lastAqi = validRecords[validRecords.length - 1].aqi!;
  
  for (let i = 1; i <= days; i++) {
    const forecastDate = new Date(lastDate);
    forecastDate.setDate(forecastDate.getDate() + i);
    
    const seasonalFactor = getSeasonalFactor(forecastDate);
    const weeklyPattern = getWeeklyPattern(i);
    
    const trendComponent = trend * i * 0.3;
    const seasonalComponent = seasonalFactor * 10;
    const weeklyComponent = weeklyPattern * 5;
    const randomNoise = (Math.random() - 0.5) * 15;
    
    let predictedAqi = lastAqi + trendComponent + seasonalComponent + weeklyComponent + randomNoise;
    
    predictedAqi = Math.max(0, Math.min(500, predictedAqi));
    predictedAqi = Math.round(predictedAqi);
    
    const category = getAQICategory(predictedAqi);
    const recommendation = getHealthRecommendation(predictedAqi);
    
    forecasts.push({
      date: forecastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      predictedAqi,
      category,
      recommendation,
    });
    
    if (i % 7 === 0) {
      lastAqi = predictedAqi;
    }
  }
  
  return forecasts;
}

function generateSimpleForecast(records: AQIRecord[], days: number): ForecastData[] {
  const avgAqi = records.length > 0 
    ? records.reduce((sum, r) => sum + (r.aqi || 0), 0) / records.length 
    : 100;
  
  const lastDate = records.length > 0 
    ? new Date(records[records.length - 1].date) 
    : new Date();
  
  const forecasts: ForecastData[] = [];
  
  for (let i = 1; i <= days; i++) {
    const forecastDate = new Date(lastDate);
    forecastDate.setDate(forecastDate.getDate() + i);
    
    const variation = (Math.random() - 0.5) * 40;
    let predictedAqi = Math.round(avgAqi + variation);
    predictedAqi = Math.max(0, Math.min(500, predictedAqi));
    
    forecasts.push({
      date: forecastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      predictedAqi,
      category: getAQICategory(predictedAqi),
      recommendation: getHealthRecommendation(predictedAqi),
    });
  }
  
  return forecasts;
}

function calculateMovingAverage(data: number[], window: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - window + 1);
    const windowData = data.slice(start, i + 1);
    const avg = windowData.reduce((sum, val) => sum + val, 0) / windowData.length;
    result.push(avg);
  }
  return result;
}

function calculateTrend(data: number[]): number {
  if (data.length < 2) return 0;
  
  const n = data.length;
  const recent = data.slice(-14);
  const x = recent.map((_, i) => i);
  const y = recent;
  
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
  const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0);
  
  const slope = (recent.length * sumXY - sumX * sumY) / (recent.length * sumXX - sumX * sumX);
  
  return slope;
}

function getSeasonalFactor(date: Date): number {
  const month = date.getMonth();
  
  if (month >= 10 || month <= 1) {
    return 1.5;
  } else if (month >= 2 && month <= 4) {
    return 0.8;
  } else if (month >= 5 && month <= 8) {
    return -0.5;
  } else {
    return 0.3;
  }
}

function getWeeklyPattern(dayOffset: number): number {
  const dayOfWeek = dayOffset % 7;
  
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return -0.8;
  } else if (dayOfWeek === 1 || dayOfWeek === 5) {
    return 1.2;
  } else {
    return 0.5;
  }
}
