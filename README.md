# TenantMapper

A Next.js web application that helps commercial real estate professionals discover all business tenants at a given address using Google Places API.

## Features

- 🔍 Search for all businesses at any commercial property address
- 🗺️ Interactive Google Maps visualization
- 📊 Tenant mix analysis and charts
- 📄 Export to CSV and PDF
- 📱 Mobile responsive design

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful UI components
- **Google Places API (New)** - Business discovery
- **Google Maps** - Interactive mapping
- **@react-pdf/renderer** - PDF generation
- **papaparse** - CSV export

## Getting Started

### Prerequisites

- Node.js 20.9 or higher
- npm or yarn
- Google Cloud account with Places API (New) enabled

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TenantMapper
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Add your Google Maps API key to `.env.local`:
```
GOOGLE_MAPS_API_KEY=your_google_api_key_here
```

### Getting API Keys

#### Google Places API (New)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Places API (New)**:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Places API (New)"
   - Click "Enable"
4. Create credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy your API key
5. (Recommended) Restrict your API key:
   - Click on the API key to edit it
   - Under "API restrictions", select "Restrict key"
   - Choose "Places API (New)" only
   - Save changes

6. Add the API key to your `.env.local` file

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
/app
  /page.tsx              # Main search interface
  /layout.tsx            # Root layout
  /actions               # Server actions
    /getTenants.ts       # Google Places API search
    /getPlaceDetails.ts  # Individual business details
  /api                   # API routes
    /export-csv/route.ts # CSV export endpoint
    /export-pdf/route.ts # PDF export endpoint
/components
  /search-form.tsx       # Search input component
  /tenant-list.tsx       # List of tenants
  /tenant-card.tsx       # Individual tenant card
  /property-map.tsx      # Google Maps component
  /tenant-mix-chart.tsx  # Category distribution chart
  /export-buttons.tsx    # Export functionality
  /pdf-report.tsx        # PDF report template
  /ui/                   # shadcn/ui components
/lib
  /utils.ts              # Utility functions
  /types.ts              # TypeScript type definitions
```

## Testing Addresses

Try these addresses to test the application:

- "2300 Lohmans Spur, Lakeway, TX" - Strip center with multiple tenants
- "The Domain, Austin, TX" - Large mixed-use development
- "Barton Creek Square Mall, Austin, TX" - Major mall
- "1 Congress Ave, Austin, TX" - Office building
- "Tech Ridge Center, Austin, TX" - Retail center

## License

ISC
