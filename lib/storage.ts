import { Invoice } from '@/types/invoice';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { getBusinessSettings } from './settings';

const STORAGE_KEY = 'invoices';

export function getInvoices(): Invoice[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading invoices:', error);
    return [];
  }
}

export function getInvoiceById(id: string): Invoice | null {
  const invoices = getInvoices();
  return invoices.find((inv) => inv.id === id) || null;
}

export function saveInvoice(invoice: Invoice): void {
  if (typeof window === 'undefined') return;
  try {
    const invoices = getInvoices();
    const existingIndex = invoices.findIndex((inv) => inv.id === invoice.id);
    
    if (existingIndex >= 0) {
      invoices[existingIndex] = invoice;
    } else {
      invoices.push(invoice);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
  } catch (error) {
    console.error('Error saving invoice:', error);
  }
}

export function deleteInvoice(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const invoices = getInvoices();
    const filtered = invoices.filter((inv) => inv.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting invoice:', error);
  }
}

export function clearAllInvoices(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing invoices:', error);
  }
}

export function generateInvoiceNumber(): string {
  const today = dayjs().format('YYYYMMDD');
  const invoices = getInvoices();
  
  // Find invoices created today
  const todayInvoices = invoices.filter((inv) =>
    inv.invoice_number.startsWith(`INV-${today}`)
  );
  
  // Generate next number
  const nextNumber = String(todayInvoices.length + 1).padStart(4, '0');
  return `INV-${today}-${nextNumber}`;
}

export function createNewInvoice(): Partial<Invoice> {
  const settings = getBusinessSettings();
  
  return {
    id: uuidv4(),
    invoice_number: generateInvoiceNumber(),
    date: dayjs().format('YYYY-MM-DD'),
    due_date: dayjs().add(7, 'day').format('YYYY-MM-DD'),
    customer_name: '',
    customer_email: '',
    customer_address: '',
    tax_percent: settings.default_tax_percent,
    discount_amount: 0,
    subtotal: 0,
    total: 0,
    notes: '',
    items: [{ description: '', qty: 1, unit_price: 0 }],
  };
}

