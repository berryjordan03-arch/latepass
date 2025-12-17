# Design Guidelines: Event Ticket Price Discovery Platform

## Design Approach
**System-Based with Reference Influences**: Using Material Design principles for information-dense interfaces, drawing inspiration from Skiplagged's no-nonsense comparison layout, Kayak's price matrix displays, and CoinGecko's price tracking interfaces. This creates a data-forward experience where transparency and quick decision-making are paramount.

## Core Design Principles
1. **Radical Transparency**: Price differences, markups, and reseller tactics must be immediately visible
2. **Scan-First Design**: Users should grasp value propositions within 2 seconds of viewing any section
3. **Data Hierarchy**: Price is king, followed by venue/seller trust indicators, then secondary details
4. **Action-Oriented**: Every comparison should lead to a clear next step

## Typography System
- **Primary Font**: Inter (Google Fonts) - excellent for data-heavy interfaces
- **Accent Font**: Space Grotesk (Google Fonts) - for headlines and emphasis
- **Hierarchy**:
  - Hero Headlines: Space Grotesk, 48-64px (desktop), 32-40px (mobile), bold
  - Section Headers: Space Grotesk, 32-40px, semibold
  - Price Display (Large): Inter, 36-48px, bold
  - Price Display (Standard): Inter, 24-28px, semibold
  - Body Text: Inter, 16px, regular
  - Small Data/Labels: Inter, 14px, medium
  - Micro Labels: Inter, 12px, medium

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, and 12 for consistency
- Micro spacing: p-2, gap-2 (cards, tight elements)
- Standard spacing: p-4, gap-4, m-4 (most components)
- Section spacing: py-12 (mobile), py-20 (desktop)
- Container max-width: max-w-7xl for main content

## Component Library

### Hero Section
- Full-width search-first hero (70vh)
- Large search bar with event name, location, date picker
- Background: Large hero image showing an excited concert/sports crowd
- Prominent value proposition: "Stop Overpaying. See Real Ticket Prices."
- Quick stats bar below search: "Saved users $2.4M this month" with trust indicators

### Search & Filters
- Horizontal filter bar with dropdowns: Category, Location, Date Range, Price Range
- "Sort by" options: Best Deal, Lowest Price, Soonest Event, Most Popular
- Active filter tags with clear-all option
- Advanced filters collapse panel for venue type, seller preferences

### Price Comparison Cards
- Card-based grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each card contains:
  - Event thumbnail image (square aspect)
  - Event name, venue, date/time
  - LARGE price display with comparison badge ("42% below average")
  - Source indicator with trust score
  - Price history sparkline chart (inline mini chart)
  - "View Details" CTA button
- Markup indicators: Red badge showing "+$87 markup" for resale tickets
- Official ticket indicator: Green verified badge

### Detailed Event View
- Split layout: Left 60% (ticket listings), Right 40% (event info + sticky)
- Price matrix table showing all available sections/seats
- Interactive seating chart (if available)
- Price history graph (full-size area chart, 30-90 day view)
- Trust indicators: Seller ratings, purchase protection details
- Alert setup panel: "Notify me when price drops below $X"

### Price History Charts
- Area charts with gradient fills
- Key price points marked: Release Date, Avg Resale, Current
- Toggle view: 7 days, 30 days, 90 days, All time
- Prediction indicator if prices are likely to drop

### Trust & Transparency Elements
- Seller badges: Official Venue, Verified Reseller, Individual Seller
- Markup percentage badges (bright red for high markups)
- Fee breakdowns (always visible, never hidden)
- "Original price" strikethrough when showing resale

### Navigation
- Sticky top nav with search, categories dropdown, saved searches, alerts icon
- Mobile: Hamburger menu with slide-out drawer
- Footer: Standard links, social proof metrics, contact

### Alerts & Notifications
- Price drop notification cards (toast style, top-right)
- Email alert setup forms with price target input
- Saved searches dashboard with price tracking

### Data Visualizations
- Mini sparkline charts (inline with listings)
- Full area charts (detailed views)
- Comparison bars showing price ranges across sellers
- Heat maps for pricing trends by day/time

## Images
1. **Hero Background**: Large, energetic crowd photo at a concert or sporting event - captures excitement and emotional connection to live events
2. **Event Thumbnails**: Square images (1:1 aspect) for each event listing - artist/team photos or venue shots
3. **Trust Badges/Icons**: Use Font Awesome icons for verified sellers, shields, checkmarks
4. **Placeholder States**: Use subtle illustrations for empty states (no results, no saved searches)

**Hero Image Treatment**: Semi-transparent dark overlay (opacity 0.6) over image with white text, search bar has backdrop-blur-lg background

## Animations
Minimal and purposeful:
- Smooth transitions on filter applications (300ms)
- Price update animations when deals refresh
- Chart data loading states (skeleton screens)
- Hover lift on cards (translate-y slight movement)

## Mobile Considerations
- Stack all multi-column layouts to single column
- Fixed bottom CTA bar for detailed event views
- Simplified charts optimized for small screens
- Swipeable price comparison cards
- Collapsible filter panels

## Accessibility
- High contrast price displays
- Clear focus states on all interactive elements
- ARIA labels for chart data points
- Keyboard navigation throughout comparison tables
- Screen reader announcements for price updates