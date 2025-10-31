# AQI Monitoring Dashboard

## Overview

An Air Quality Index (AQI) monitoring and forecasting web application that allows users to upload CSV datasets containing air quality measurements from multiple cities. The system processes the data, provides interactive visualizations, generates 30-day forecasts using LSTM-based predictions, and offers health recommendations for both general populations and sensitive groups (asthma patients, children, elderly, pregnant women, etc.).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server

**UI Component Library**: shadcn/ui (based on Radix UI primitives) following Material Design 3 principles
- All UI components are local to the project (not installed as npm packages)
- Styled with Tailwind CSS using a custom design system
- Typography: Roboto font family for text, Roboto Mono for numerical displays

**State Management**: TanStack Query (React Query) for server state management
- Query client configured with infinite stale time and disabled refetching
- Custom query functions for API interactions with 401 handling

**Routing**: wouter for lightweight client-side routing
- Single main route (Home/Dashboard)
- Not Found page for unmatched routes

**Data Visualization**: Recharts library for all charts and graphs
- Line charts for AQI trends over time
- Pie charts for pollutant composition
- Bar charts for top polluted days and forecasts
- Custom tooltips and color coding based on AQI categories

**Key Design Patterns**:
- Component-based architecture with clear separation of concerns
- Custom hooks for reusable logic (mobile detection, toast notifications)
- Upload-first workflow: users must upload CSV before accessing dashboard
- Single-page application with conditional rendering based on upload state

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**Language**: TypeScript with ES modules

**API Design**: RESTful API with the following endpoints:
- `POST /api/upload` - CSV file upload and processing
- `GET /api/cities` - Retrieve list of available cities
- `GET /api/city/:city` - Get data for specific city
- `GET /api/city/:city/summary` - Get summary statistics for city
- `GET /api/forecast/:city` - Generate and return 30-day forecast

**Data Processing Pipeline**:
1. CSV parsing using PapaParse library
2. Data validation using Zod schemas
3. Data cleaning with forward-fill and backward-fill for missing values
4. In-memory storage using Map data structures
5. Forecast generation using moving averages, trend analysis, and seasonal patterns

**Storage Strategy**: In-memory storage (MemStorage class)
- Data stored in Map structures keyed by city name
- All data cleared and replaced on new CSV upload
- Records automatically sorted by date per city
- Fast retrieval optimized for dashboard queries

**Data Validation**: Zod schemas define strict types for AQI records
- Nullable numeric fields for all pollutant measurements
- String fields for city, date, and AQI bucket categories
- Type safety enforced throughout the application

### Forecasting System

**Algorithm**: Simplified LSTM-inspired time series prediction
- Uses moving average calculation (7-day window)
- Trend detection from recent historical data (last 60 records)
- Seasonal adjustment factors based on month
- Weekly pattern recognition
- Random noise injection for realistic variation

**Forecast Features**:
- 30-day predictions from last known date
- AQI category classification (Good, Satisfactory, Moderate, Poor, Very Poor, Severe)
- Health recommendations generated for each predicted day
- Special recommendations for sensitive groups

### Health Advisory System

**General Population Categories**:
- Good (0-50): Normal outdoor activities
- Satisfactory (51-100): Sensitive individuals limit prolonged exertion
- Moderate (101-200): Sensitive groups reduce outdoor activities
- Poor (201-300): Everyone limits prolonged activities
- Very Poor (301-400): Avoid outdoor activities
- Severe (401-500): Health emergency, stay indoors

**Sensitive Groups with Tailored Recommendations**:
- Asthma patients
- People with allergies
- Sinus sufferers
- Children
- Elderly
- Pregnant women

Each group receives specific, actionable advice based on current AQI levels.

## External Dependencies

### Core Framework Dependencies
- **React 18**: UI rendering and component library
- **Express.js**: HTTP server and API routing
- **Vite**: Build tool and development server with HMR
- **TypeScript**: Type safety across frontend and backend

### UI Component Libraries
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, selects, etc.)
- **shadcn/ui**: Pre-built components following Material Design 3
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Icon library

### Data & Validation
- **Zod**: Runtime type validation and schema definitions
- **TanStack Query**: Server state management and caching
- **PapaParse**: CSV parsing and processing
- **date-fns**: Date manipulation utilities

### Charting & Visualization
- **Recharts**: React charting library built on D3

### File Upload
- **Multer**: Multipart/form-data file upload middleware

### Development Tools
- **Replit-specific plugins**: Runtime error overlay, cartographer, dev banner
- **wouter**: Lightweight routing library

### Database Configuration (Prepared but Not Actively Used)
- **Drizzle ORM**: SQL query builder (configured for PostgreSQL)
- **@neondatabase/serverless**: Neon PostgreSQL driver
- Database schema defined but currently using in-memory storage
- Migration configuration present in drizzle.config.ts

### Design & Fonts
- **Google Fonts**: Roboto and Roboto Mono font families
- **Material Design 3**: Design system guidelines for spacing, colors, and components