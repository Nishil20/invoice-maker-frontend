import { jsPDF } from 'jspdf';
import { Invoice, BusinessSettings } from '@/types/invoice';
import dayjs from 'dayjs';

export function generateInvoicePDF(
  invoice: Invoice,
  businessSettings: BusinessSettings
): Blob {
  const doc = new jsPDF();
  
  // Set font
  doc.setFont('helvetica');
  
  // Header - Business Info
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(businessSettings.company_name, 20, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(businessSettings.company_address, 20, 28);
  doc.text(businessSettings.company_email, 20, 34);
  doc.text(businessSettings.company_phone, 20, 40);
  doc.text(`Tax ID: ${businessSettings.company_tax_id}`, 20, 46);
  
  // Invoice Title
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 150, 20);
  
  // Invoice Details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Invoice #: ${invoice.invoice_number}`, 150, 30);
  doc.text(`Date: ${dayjs(invoice.date).format('MMM DD, YYYY')}`, 150, 36);
  doc.text(`Due Date: ${dayjs(invoice.due_date).format('MMM DD, YYYY')}`, 150, 42);
  
  // Line separator
  doc.setLineWidth(0.5);
  doc.line(20, 52, 190, 52);
  
  // Bill To Section
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Bill To:', 20, 62);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(invoice.customer_name, 20, 70);
  doc.text(invoice.customer_email, 20, 76);
  
  // Split address into multiple lines if needed
  const addressLines = doc.splitTextToSize(invoice.customer_address, 80);
  doc.text(addressLines, 20, 82);
  
  // Items Table Header
  const tableTop = 100;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setFillColor(240, 240, 240);
  doc.rect(20, tableTop, 170, 8, 'F');
  
  doc.text('Description', 22, tableTop + 5.5);
  doc.text('Qty', 120, tableTop + 5.5);
  doc.text('Unit Price', 140, tableTop + 5.5);
  doc.text('Amount', 170, tableTop + 5.5);
  
  // Items
  doc.setFont('helvetica', 'normal');
  let yPos = tableTop + 15;
  
  invoice.items.forEach((item) => {
    const amount = item.qty * item.unit_price;
    
    // Description with word wrap
    const descLines = doc.splitTextToSize(item.description, 95);
    doc.text(descLines, 22, yPos);
    
    doc.text(String(item.qty), 120, yPos);
    doc.text(`Rs. ${item.unit_price.toFixed(2)}`, 140, yPos);
    doc.text(`Rs. ${amount.toFixed(2)}`, 170, yPos);
    
    yPos += Math.max(descLines.length * 5, 8);
    
    // Add new page if needed
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
  });
  
  // Totals Section
  yPos += 5;
  doc.setLineWidth(0.3);
  doc.line(120, yPos, 190, yPos);
  
  yPos += 8;
  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', 140, yPos);
  doc.text(`Rs. ${invoice.subtotal.toFixed(2)}`, 170, yPos);
  
  yPos += 6;
  const taxAmount = (invoice.subtotal * invoice.tax_percent) / 100;
  doc.text(`Tax (${invoice.tax_percent}%):`, 140, yPos);
  doc.text(`Rs. ${taxAmount.toFixed(2)}`, 170, yPos);
  
  if (invoice.discount_amount > 0) {
    yPos += 6;
    doc.text('Discount:', 140, yPos);
    doc.text(`-Rs. ${invoice.discount_amount.toFixed(2)}`, 170, yPos);
  }
  
  yPos += 8;
  doc.setLineWidth(0.5);
  doc.line(120, yPos - 2, 190, yPos - 2);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Total:', 140, yPos + 2);
  doc.text(`Rs. ${invoice.total.toFixed(2)}`, 170, yPos + 2);
  
  // Notes
  if (invoice.notes) {
    yPos += 15;
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Notes:', 20, yPos);
    
    doc.setFont('helvetica', 'normal');
    const notesLines = doc.splitTextToSize(invoice.notes, 170);
    doc.text(notesLines, 20, yPos + 6);
  }
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(128, 128, 128);
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  return doc.output('blob');
}

