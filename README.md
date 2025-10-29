# Invoice Maker

A modern, feature-rich invoice management application built with Next.js, TailwindCSS, and jsPDF. Create, manage, and analyze invoices entirely in your browser with local storage persistence.

## Features

- **Invoice Creation**: Create professional invoices with custom line items, tax, and discounts
- **PDF Export & Print**: Download invoices as PDFs or print them directly
- **Local Storage**: All data stored securely in your browser (no backend required)
- **Advanced Filtering**: Filter invoices by customer, date range, and amount
- **Analytics Dashboard**: Track revenue, top customers, and monthly performance
- **Auto-numbering**: Automatic invoice number generation by date
- **Web Share API**: Share invoices directly from your browser (on supported devices)
- **Configurable Settings**: Customize your business details that appear on invoices
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS
- **PDF Generation**: jsPDF (programmatic generation without html2canvas)
- **Date Handling**: dayjs
- **Storage**: Browser LocalStorage
- **Charts**: Pure CSS (no external chart libraries)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd invoice-gen
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app
  /create          # Invoice creation page
  /invoices        # Invoice list page
  /invoices/[id]   # Invoice detail/preview page
  /analytics       # Analytics dashboard
  /settings        # Business settings configuration
  layout.tsx       # Root layout with navigation
  page.tsx         # Home page

/components
  InvoiceForm.tsx          # Form with live calculations
  InvoiceList.tsx          # List with filters and sorting
  InvoicePreview.tsx       # Printable invoice view
  AnalyticsCards.tsx       # Metric summary cards
  MonthlyBarChart.tsx      # CSS-only bar chart
  Navbar.tsx               # Navigation component

/lib
  storage.ts        # LocalStorage CRUD operations
  pdf.ts            # jsPDF programmatic generation
  calculations.ts   # Invoice totals logic
  settings.ts       # Business settings management

/types
  invoice.ts        # TypeScript interfaces
```

## Usage

### Creating an Invoice

1. Navigate to "Create Invoice" from the navigation bar
2. Fill in customer details
3. Add line items with descriptions, quantities, and prices
4. Set tax percentage and discount (if applicable)
5. Add notes for the customer
6. Click "Save Invoice" to store it locally

### Managing Invoices

- View all invoices in the "Invoices" page
- Use filters to search by customer name, date range, or amount
- Sort by date, customer, or total amount
- Click "View" to see invoice details
- Click "Delete" to remove an invoice
- Use "Clear All Invoices" to delete all stored invoices (with confirmation)

### Exporting & Sharing

From the invoice detail page, you can:
- **Print**: Opens the browser print dialog
- **Download PDF**: Generates and downloads a PDF file
- **Share**: Uses the Web Share API (on supported devices) to share the PDF

### Analytics

The Analytics page provides:
- Total number of invoices
- Total revenue across all invoices
- Average invoice amount
- Top 5 customers by total billed amount
- Monthly revenue bar chart for the current year

### Settings

Configure your business details in the Settings page:
- Company name
- Email address
- Business address
- Phone number
- Tax ID / GST number
- Default tax percentage

These details will appear on all invoices and PDFs.

## Data Storage

All data is stored in your browser's LocalStorage under two keys:
- `invoices`: Array of invoice objects
- `business_settings`: Business configuration object

**Note**: Data is stored locally and is not sent to any server. Clearing your browser data will delete all invoices and settings.

## Building for Production

```bash
npm run build
npm start
```

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Web Share API support varies by browser and requires HTTPS in production

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

