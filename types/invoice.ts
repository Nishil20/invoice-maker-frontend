export interface InvoiceItem {
  description: string;
  qty: number;
  unit_price: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  customer_name: string;
  customer_email: string;
  customer_address: string;
  date: string;
  due_date: string;
  tax_percent: number;
  discount_amount: number;
  subtotal: number;
  total: number;
  notes: string;
  items: InvoiceItem[];
}

export interface BusinessSettings {
  company_name: string;
  company_email: string;
  company_address: string;
  company_phone: string;
  company_tax_id: string;
  default_tax_percent: number;
}

export interface AnalyticsData {
  totalInvoices: number;
  totalRevenue: number;
  averageInvoiceAmount: number;
  topCustomers: { name: string; total: number }[];
  monthlyTotals: { month: string; total: number }[];
}

