import { InvoiceItem } from '@/types/invoice';

export function calculateSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + item.qty * item.unit_price, 0);
}

export function calculateTax(subtotal: number, taxPercent: number): number {
  return (subtotal * taxPercent) / 100;
}

export function calculateTotal(
  subtotal: number,
  tax: number,
  discount: number
): number {
  return subtotal + tax - discount;
}

