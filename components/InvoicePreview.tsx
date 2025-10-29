'use client';

import { Invoice, BusinessSettings } from '@/types/invoice';
import { generateInvoicePDF } from '@/lib/pdf';
import dayjs from 'dayjs';

interface InvoicePreviewProps {
  invoice: Invoice;
  businessSettings: BusinessSettings;
}

export default function InvoicePreview({
  invoice,
  businessSettings,
}: InvoicePreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const blob = generateInvoicePDF(invoice, businessSettings);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoice.invoice_number}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        const blob = generateInvoicePDF(invoice, businessSettings);
        const file = new File([blob], `${invoice.invoice_number}.pdf`, {
          type: 'application/pdf',
        });

        await navigator.share({
          title: `Invoice ${invoice.invoice_number}`,
          text: `Invoice for ${invoice.customer_name}`,
          files: [file],
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('Web Share API is not supported in your browser.');
    }
  };

  const taxAmount = (invoice.subtotal * invoice.tax_percent) / 100;

  return (
    <div>
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mb-6 print:hidden">
        <button
          onClick={handlePrint}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Print
        </button>
        <button
          onClick={handleDownloadPDF}
          className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
        >
          Download PDF
        </button>
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button
            onClick={handleShare}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Share
          </button>
        )}
      </div>

      {/* Invoice Preview */}
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-4xl mx-auto print:shadow-none print:p-0">
        {/* Header */}
        <div className="flex justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {businessSettings.company_name}
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              {businessSettings.company_address}
            </p>
            <p className="text-sm text-gray-600">{businessSettings.company_email}</p>
            <p className="text-sm text-gray-600">{businessSettings.company_phone}</p>
            <p className="text-sm text-gray-600">
              Tax ID: {businessSettings.company_tax_id}
            </p>
          </div>
          <div className="text-right">
            <h2 className="text-3xl font-bold text-gray-900">INVOICE</h2>
            <p className="text-sm text-gray-600 mt-2">
              <span className="font-semibold">Invoice #:</span>{' '}
              {invoice.invoice_number}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Date:</span>{' '}
              {dayjs(invoice.date).format('MMM DD, YYYY')}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Due Date:</span>{' '}
              {dayjs(invoice.due_date).format('MMM DD, YYYY')}
            </p>
          </div>
        </div>

        {/* Customer Details */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Bill To:</h3>
          <p className="text-gray-900 font-semibold">{invoice.customer_name}</p>
          <p className="text-sm text-gray-600">{invoice.customer_email}</p>
          <p className="text-sm text-gray-600 whitespace-pre-line">
            {invoice.customer_address}
          </p>
        </div>

        {/* Items Table */}
        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                  Description
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                  Qty
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                  Unit Price
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="px-4 py-3 text-sm text-gray-900">
                    {item.description}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-center">
                    {item.qty}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right">
                    ₹{item.unit_price.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-right font-semibold">
                    ₹{(item.qty * item.unit_price).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-64">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-700">Subtotal:</span>
              <span className="text-sm font-semibold text-gray-900">
                ₹{invoice.subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-sm text-gray-700">
                Tax ({invoice.tax_percent}%):
              </span>
              <span className="text-sm font-semibold text-gray-900">
                ₹{taxAmount.toFixed(2)}
              </span>
            </div>
            {invoice.discount_amount > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-sm text-gray-700">Discount:</span>
                <span className="text-sm font-semibold text-red-600">
                  -₹{invoice.discount_amount.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between py-3 border-t-2 border-gray-300">
              <span className="text-lg font-bold text-gray-900">Total:</span>
              <span className="text-lg font-bold text-blue-600">
                ₹{invoice.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Notes:</h3>
            <p className="text-sm text-gray-600 whitespace-pre-line">
              {invoice.notes}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-12 pt-6 border-t border-gray-200">
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
}

