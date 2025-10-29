'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Invoice, InvoiceItem } from '@/types/invoice';
import { calculateSubtotal, calculateTax, calculateTotal } from '@/lib/calculations';
import { saveInvoice, createNewInvoice } from '@/lib/storage';
import { getBusinessSettings } from '@/lib/settings';
import { generateInvoicePDF } from '@/lib/pdf';

interface InvoiceFormProps {
  initialInvoice?: Invoice;
}

export default function InvoiceForm({ initialInvoice }: InvoiceFormProps) {
  const router = useRouter();
  const [invoice, setInvoice] = useState<Partial<Invoice>>(
    initialInvoice || createNewInvoice()
  );
  const [isSaving, setIsSaving] = useState(false);

  // Calculate totals whenever items, tax, or discount change
  useEffect(() => {
    if (invoice.items && invoice.items.length > 0) {
      const subtotal = calculateSubtotal(invoice.items);
      const tax = calculateTax(subtotal, invoice.tax_percent || 0);
      const total = calculateTotal(subtotal, tax, invoice.discount_amount || 0);
      
      setInvoice((prev) => ({
        ...prev,
        subtotal,
        total,
      }));
    }
  }, [invoice.items, invoice.tax_percent, invoice.discount_amount]);

  const handleInputChange = (field: keyof Invoice, value: string | number) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...(invoice.items || [])];
    newItems[index] = { ...newItems[index], [field]: value };
    setInvoice((prev) => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    const newItems = [
      ...(invoice.items || []),
      { description: '', qty: 1, unit_price: 0 },
    ];
    setInvoice((prev) => ({ ...prev, items: newItems }));
  };

  const removeItem = (index: number) => {
    const newItems = (invoice.items || []).filter((_, i) => i !== index);
    setInvoice((prev) => ({ ...prev, items: newItems }));
  };

  const handleSave = () => {
    if (!invoice.customer_name || !invoice.items || invoice.items.length === 0) {
      alert('Please fill in customer name and at least one item');
      return;
    }

    setIsSaving(true);
    saveInvoice(invoice as Invoice);
    setTimeout(() => {
      router.push('/invoices');
    }, 300);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const businessSettings = getBusinessSettings();
    const blob = generateInvoicePDF(invoice as Invoice, businessSettings);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoice.invoice_number}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-md rounded-lg p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">Create Invoice</h1>

      {/* Invoice Number and Dates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Invoice Number
          </label>
          <input
            type="text"
            value={invoice.invoice_number || ''}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Date
          </label>
          <input
            type="date"
            value={invoice.date || ''}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Due Date
          </label>
          <input
            type="date"
            value={invoice.due_date || ''}
            onChange={(e) => handleInputChange('due_date', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Customer Details */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Customer Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Customer Name *
            </label>
            <input
              type="text"
              value={invoice.customer_name || ''}
              onChange={(e) => handleInputChange('customer_name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Customer Email
            </label>
            <input
              type="email"
              value={invoice.customer_email || ''}
              onChange={(e) => handleInputChange('customer_email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Customer Address
          </label>
          <textarea
            value={invoice.customer_address || ''}
            onChange={(e) => handleInputChange('customer_address', e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Items */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Items</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700">
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                  Description
                </th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300 w-24">
                  Qty
                </th>
                <th className="px-3 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300 w-32">
                  Unit Price
                </th>
                <th className="px-3 py-2 text-right text-sm font-medium text-gray-700 dark:text-gray-300 w-32">
                  Amount
                </th>
                <th className="px-3 py-2 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {(invoice.items || []).map((item, index) => (
                <tr key={index} className="border-b border-gray-200 dark:border-gray-700">
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(index, 'description', e.target.value)
                      }
                      className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Item description"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        handleItemChange(index, 'qty', Number(e.target.value))
                      }
                      className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) =>
                        handleItemChange(index, 'unit_price', Number(e.target.value))
                      }
                      className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </td>
                  <td className="px-3 py-2 text-right text-gray-900 dark:text-gray-100">
                    ₹{(item.qty * item.unit_price).toFixed(2)}
                  </td>
                  <td className="px-3 py-2">
                    {(invoice.items || []).length > 1 && (
                      <button
                        onClick={() => removeItem(index)}
                        className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                      >
                        ×
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button
          onClick={addItem}
          className="mt-3 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
        >
          + Add Item
        </button>
      </div>

      {/* Tax and Discount */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Tax %
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={invoice.tax_percent || 0}
            onChange={(e) => handleInputChange('tax_percent', Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Discount Amount
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={invoice.discount_amount || 0}
            onChange={(e) =>
              handleInputChange('discount_amount', Number(e.target.value))
            }
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Notes
        </label>
        <textarea
          value={invoice.notes || ''}
          onChange={(e) => handleInputChange('notes', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Thank you for your business!"
        />
      </div>

      {/* Totals */}
      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-gray-700 dark:text-gray-300">Subtotal:</span>
          <span className="font-semibold text-gray-900 dark:text-gray-100">₹{(invoice.subtotal || 0).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-700 dark:text-gray-300">
            Tax ({invoice.tax_percent || 0}%):
          </span>
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            ₹{calculateTax(invoice.subtotal || 0, invoice.tax_percent || 0).toFixed(2)}
          </span>
        </div>
        {(invoice.discount_amount || 0) > 0 && (
          <div className="flex justify-between mb-2">
            <span className="text-gray-700 dark:text-gray-300">Discount:</span>
            <span className="font-semibold text-red-600 dark:text-red-400">
              -₹{(invoice.discount_amount || 0).toFixed(2)}
            </span>
          </div>
        )}
        <div className="flex justify-between pt-2 border-t border-gray-300 dark:border-gray-600">
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">Total:</span>
          <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
            ₹{(invoice.total || 0).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-6 py-2 bg-green-600 dark:bg-green-500 text-white rounded-md hover:bg-green-700 dark:hover:bg-green-600 transition-colors disabled:bg-gray-400"
        >
          {isSaving ? 'Saving...' : 'Save Invoice'}
        </button>
        <button
          onClick={handlePrint}
          className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
        >
          Print
        </button>
        <button
          onClick={handleDownloadPDF}
          className="px-6 py-2 bg-purple-600 dark:bg-purple-500 text-white rounded-md hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

