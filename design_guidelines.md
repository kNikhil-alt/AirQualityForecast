# Air Quality Index Monitoring & Forecasting Website - Design Guidelines

## Design Approach

**Selected System**: Material Design 3 (Material You)
**Rationale**: Optimal for data-intensive environmental monitoring applications with complex visualizations, robust component library for charts and tables, excellent accessibility patterns, and proven success in dashboard interfaces.

## Core Design Principles

1. **Data First**: Visualizations are the primary content - maximize chart clarity and readability
2. **Progressive Disclosure**: Start with overview metrics, allow drill-down into details
3. **Contextual Guidance**: Health advisories appear alongside relevant data points
4. **Responsive Hierarchy**: Desktop optimized for data density, mobile for essential metrics

## Typography System

**Font Family**: Roboto (via Google Fonts CDN)
- Display: Roboto, weight 500, for page title and section headers
- Body: Roboto, weight 400, for general content
- Data/Metrics: Roboto Mono, weight 500, for numerical displays

**Hierarchy**:
- Page Title: text-4xl (36px) font-medium
- Section Headers: text-2xl (24px) font-medium  
- Subsection Headers: text-xl (20px) font-medium
- Body Text: text-base (16px) font-normal
- Data Labels: text-sm (14px) font-medium
- Chart Annotations: text-xs (12px) font-normal
- AQI Values: text-3xl (30px) Roboto Mono for prominence

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 3, 4, 6, 8, 12, 16
- Component internal padding: p-4 to p-6
- Section spacing: gap-8 between major sections
- Card spacing: gap-4 between related cards
- Grid gaps: gap-6 for chart grids
- Page margins: px-4 (mobile), px-8 (tablet), px-12 (desktop)

**Container Strategy**:
- Max width: max-w-7xl for main dashboard content
- Full-width sections: Charts can expand to w-full within container
- Sidebar width: w-64 (256px) for persistent city selector (desktop)
- Card min-height: min-h-[320px] for chart containers

**Grid Layouts**:
- Desktop: 2-column grid for primary charts (grid-cols-2)
- 3-column grid for metric cards (grid-cols-3)
- Single column for forecast table and health advisories
- Mobile: All grids collapse to grid-cols-1

## Page Structure

### Header Section
- Fixed top navigation: h-16 with elevation-2 shadow
- Left: Application title "AQI Monitoring Dashboard" with air quality icon
- Center: City selector dropdown (w-64 on desktop, full-width on mobile)
- Right: CSV upload button with upload icon

### Main Dashboard Layout (Post-Upload)

**Metrics Overview Bar** (full-width)
- Grid of 4 metric cards: Current AQI, Latest PM2.5, Dominant Pollutant, Data Points
- Each card: Rounded corners (rounded-lg), elevation-1 shadow, p-6
- Large number display with label beneath

**Primary Visualization Grid** (2-column desktop)
1. **AQI Trend Chart** (Left)
   - Card container with p-6, rounded-lg
   - Chart title: text-xl font-medium mb-4
   - Line chart: h-[400px], responsive
   - X-axis: Date labels, Y-axis: AQI values
   - Tooltip on hover with date and exact AQI

2. **Pollutant Composition** (Right)
   - Pie chart: h-[400px]
   - Legend positioned right on desktop, bottom on mobile
   - Shows latest date composition
   - Interactive segments with percentage labels

**Secondary Visualizations** (Full width)
3. **Top 10 Polluted Days**
   - Horizontal bar chart preferred over vertical
   - h-[500px] for readability
   - Bars show date, AQI value, and category label
   - Sorted highest to lowest

**Data Table Section**
- Material Design data table pattern
- Sticky header row with sort indicators
- Alternating row treatments for readability
- Displays: Date | AQI | PM2.5 | PM10 | NO2 | SO2 | CO | O3
- 10 rows visible, pagination controls at bottom
- Responsive: Horizontal scroll on mobile with sticky first column

### Health Advisory Section

**AQI Category Reference Table**
- Full-width card with rounded-lg, p-6
- Table layout: Category | Range | General Advice | Icon
- 6 rows: Good, Satisfactory, Moderate, Poor, Very Poor, Severe
- Clear visual separation between categories

**Sensitive Groups Advisory**
- Grid layout: grid-cols-2 (desktop), grid-cols-1 (mobile)
- 6 advisory cards: Asthma | Allergies | Sinus | Children | Elderly | Pregnant
- Each card: min-h-[200px], rounded-lg, p-6
- Structure: Icon + Group Name (text-lg font-medium) + Bullet list of 4-5 specific recommendations
- Recommendations dynamically update based on current AQI level

### Forecast Section

**30-Day Prediction Visualization**
- Full-width card
- Segmented bar chart or line chart: h-[400px]
- X-axis: 30 dates, Y-axis: Predicted AQI
- Category threshold lines overlaid
- Interactive tooltips showing: Date | Predicted AQI | Category | Key Advisory

**Forecast Data Table**
- Similar styling to historical data table
- Columns: Date | Predicted AQI | Category | Recommended Actions
- Download CSV button: Elevated button in top-right, icon + "Download Forecast" label
- Full 30 rows visible with scroll

## Component Library

### Upload Interface (Initial State)
- Centered layout: max-w-2xl mx-auto, py-20
- Drag-and-drop zone: min-h-[400px], rounded-xl, dashed border-2
- Upload icon: Large (w-16 h-16), centered above text
- Primary text: "Drop your city_day.csv file here" (text-xl)
- Secondary text: "or click to browse" (text-sm)
- File requirements note: text-xs
- Active state: Scale-up animation on drag-over

### City Selector Dropdown
- Material Design outlined select field
- Label: "Select City" above dropdown
- Full list of cities from dataset
- Search/filter capability for long lists
- Selected city displays with location pin icon

### Cards (Chart Containers)
- Elevation-2 shadow for depth
- Rounded corners: rounded-lg
- Padding: p-6 consistently
- Chart title: mb-4 spacing before chart
- Optional action icons in top-right (download, fullscreen)

### Buttons
- Primary (CSV Upload, Download): Elevated button, px-6 py-3, rounded-md
- Secondary (Chart actions): Outlined button, px-4 py-2
- Icon buttons: w-10 h-10, rounded-full for chart controls
- All buttons: font-medium text, subtle shadow on elevation

### Badges (AQI Categories)
- Inline badges next to AQI values
- Rounded-full, px-3 py-1
- Text: text-xs font-semibold uppercase
- Positioned adjacent to numerical values

### Icons
- **Library**: Material Icons via CDN
- Icon size standard: w-6 h-6 (24px)
- Large icons (metrics): w-8 h-8
- Small icons (inline): w-4 h-4
- Icons used: cloud, location_on, upload, download, info, warning, air, people_alt

## Interactive Patterns

### Chart Interactions
- Hover tooltips: Elevation-3 shadow, rounded-md, p-3, positioned near cursor
- Tooltip content: Date/Category on first line, Value on second line, smaller advisory text
- Click legend items to toggle data series visibility
- Zoom controls for time-series charts (optional pan/zoom)

### Data Table Interactions  
- Sortable columns: Click header to sort, arrow indicator shows direction
- Row hover: Subtle elevation change
- Responsive scroll: Horizontal scroll on mobile, vertical scroll when >10 rows

### Animations
- **Minimal and Purposeful**:
  - Chart data entrance: Stagger animation on load (300ms per series)
  - Card loading: Skeleton screens with shimmer effect
  - Dropdown opening: 200ms ease-out
  - Upload zone hover: Scale 1.02 transform
- **No animations**: Page transitions, scroll effects, decorative motions

## Responsive Behavior

**Desktop (1280px+)**:
- 2-column chart grid
- Sidebar city selector persistent
- Tables show all columns
- 3-column metric cards

**Tablet (768px - 1279px)**:
- 1-column chart grid (charts stack)
- City selector in header dropdown
- Tables with horizontal scroll
- 2-column metric cards

**Mobile (<768px)**:
- All single column layouts
- Condensed header with hamburger for secondary actions
- Cards with reduced padding (p-4)
- Simplified chart legends (below charts)
- Forecast table shows essential columns only

## Accessibility Considerations

- All form inputs: Clear labels, helper text, error states
- Charts: Keyboard navigable, screen reader friendly data tables as fallback
- Focus indicators: 2px outline with offset on all interactive elements
- Color not sole indicator: Icons, patterns, and text labels reinforce categories
- Sufficient contrast for all text (minimum WCAG AA)
- Skip navigation link for keyboard users
- ARIA labels for icon-only buttons

## Loading & Empty States

**Loading State**: Skeleton screens matching final layout with shimmer animation
**Empty State** (No data): Centered message with upload reminder icon
**Error State**: Alert banner below header with retry action
**No Selection State**: Prompt to select city with arrow pointing to dropdown