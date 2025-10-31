import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import Papa from "papaparse";
import { parseCSVRow, cleanAQIData } from "./utils/dataProcessing";
import { generateForecast } from "./utils/forecast";
import { AQIRecord } from "@shared/schema";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  app.post('/api/upload', upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const csvContent = req.file.buffer.toString('utf-8');
      
      const parseResult = Papa.parse(csvContent, {
        header: true,
        skipEmptyLines: true,
      });

      if (parseResult.errors.length > 0) {
        return res.status(400).json({ error: 'Error parsing CSV file', details: parseResult.errors });
      }

      const records: AQIRecord[] = parseResult.data
        .map(parseCSVRow)
        .filter((r): r is AQIRecord => r !== null);

      if (records.length === 0) {
        return res.status(400).json({ error: 'No valid data found in CSV' });
      }

      const cleanedRecords = cleanAQIData(records);
      
      await storage.storeAQIData(cleanedRecords);

      const cities = await storage.getCities();
      
      res.json({ 
        success: true, 
        recordsProcessed: cleanedRecords.length,
        cities: cities.length,
      });
    } catch (error) {
      console.error('Error processing upload:', error);
      res.status(500).json({ error: 'Error processing file' });
    }
  });

  app.get('/api/cities', async (req, res) => {
    try {
      const cities = await storage.getCities();
      res.json(cities);
    } catch (error) {
      console.error('Error fetching cities:', error);
      res.status(500).json({ error: 'Error fetching cities' });
    }
  });

  app.get('/api/city/:city/summary', async (req, res) => {
    try {
      const { city } = req.params;
      const summary = await storage.getCitySummary(city);
      
      if (!summary) {
        return res.status(404).json({ error: 'City not found or no data available' });
      }
      
      res.json(summary);
    } catch (error) {
      console.error('Error fetching city summary:', error);
      res.status(500).json({ error: 'Error fetching city summary' });
    }
  });

  app.get('/api/city/:city/data', async (req, res) => {
    try {
      const { city } = req.params;
      const records = await storage.getCityData(city);
      
      if (!records || records.length === 0) {
        return res.status(404).json({ error: 'City not found or no data available' });
      }
      
      res.json(records);
    } catch (error) {
      console.error('Error fetching city data:', error);
      res.status(500).json({ error: 'Error fetching city data' });
    }
  });

  app.get('/api/city/:city/forecast', async (req, res) => {
    try {
      const { city } = req.params;
      const days = parseInt(req.query.days as string) || 30;
      
      const records = await storage.getCityData(city);
      
      if (!records || records.length === 0) {
        return res.status(404).json({ error: 'City not found or no data available' });
      }
      
      const forecast = generateForecast(records, days);
      
      res.json(forecast);
    } catch (error) {
      console.error('Error generating forecast:', error);
      res.status(500).json({ error: 'Error generating forecast' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
