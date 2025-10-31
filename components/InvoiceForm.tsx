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
    <div className="max-w-4xl mx-auto retro-window-light rounded-2xl p-8 relative overflow-hidden">
      <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
        Create Invoice
      </h1>

      {/* Invoice Number and Dates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
            🔢 Invoice Number
          </label>
          <input
            type="text"
            value={invoice.invoice_number || ''}
            readOnly
            className="retro-input w-full px-4 py-2 rounded-lg font-semibold bg-gray-100 dark:bg-gray-800"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
            📅 Date
          </label>
          <input
            type="date"
            value={invoice.date || ''}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
            ⏰ Due Date
          </label>
          <input
            type="date"
            value={invoice.due_date || ''}
            onChange={(e) => handleInputChange('due_date', e.target.value)}
            className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
          />
        </div>
      </div>

      {/* Customer Details */}
      <div className="mb-6 relative">
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Customer Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              👤 Customer Name *
            </label>
            <input
              type="text"
              value={invoice.customer_name || ''}
              onChange={(e) => handleInputChange('customer_name', e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              ✉️ Customer Email
            </label>
            <input
              type="email"
              value={invoice.customer_email || ''}
              onChange={(e) => handleInputChange('customer_email', e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
            🏠 Customer Address
          </label>
          <textarea
            value={invoice.customer_address || ''}
            onChange={(e) => handleInputChange('customer_address', e.target.value)}
            rows={2}
            className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
          />
        </div>
      </div>

      {/* Items */}
      <div className="mb-6 relative">
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Items
        </h2>
        <div className="overflow-x-auto bg-white/50 dark:bg-purple-900/20 rounded-xl border-3 border-purple-400 p-3">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 dark:from-pink-900/50 dark:via-purple-900/50 dark:to-blue-900/50">
                <th className="px-3 py-3 text-left text-sm font-bold text-purple-800 dark:text-purple-200">
                  📝 Description
                </th>
                <th className="px-3 py-3 text-left text-sm font-bold text-purple-800 dark:text-purple-200 w-24">
                  🔢 Qty
                </th>
                <th className="px-3 py-3 text-left text-sm font-bold text-purple-800 dark:text-purple-200 w-32">
                  💵 Unit Price
                </th>
                <th className="px-3 py-3 text-right text-sm font-bold text-purple-800 dark:text-purple-200 w-32">
                  💰 Amount
                </th>
                <th className="px-3 py-3 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {(invoice.items || []).map((item, index) => (
                <tr key={index} className="border-b-2 border-purple-200 dark:border-purple-700">
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(index, 'description', e.target.value)
                      }
                      className="retro-input w-full px-3 py-2 rounded-lg font-semibold"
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
                      className="retro-input w-full px-3 py-2 rounded-lg font-semibold"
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
                      className="retro-input w-full px-3 py-2 rounded-lg font-semibold"
                    />
                  </td>
                  <td className="px-3 py-2 text-right text-purple-900 dark:text-purple-100 font-bold">
                    ₹{(item.qty * item.unit_price).toFixed(2)}
                  </td>
                  <td className="px-3 py-2">
                    {(invoice.items || []).length > 1 && (
                      <button
                        onClick={() => removeItem(index)}
                        className="w-8 h-8 rounded-full bg-gradient-to-r from-red-400 to-pink-400 dark:from-red-600 dark:to-pink-600 text-white font-bold hover:shadow-lg transition-all border-2 border-purple-400"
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
          className="retro-button mt-4 px-6 py-3 bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 dark:from-green-600 dark:via-cyan-600 dark:to-blue-600 text-white rounded-xl font-bold"
        >
          ➕ Add Item
        </button>
      </div>

      {/* Tax and Discount */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
            📊 Tax %
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={invoice.tax_percent || 0}
            onChange={(e) => handleInputChange('tax_percent', Number(e.target.value))}
            className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
            🎁 Discount Amount
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={invoice.discount_amount || 0}
            onChange={(e) =>
              handleInputChange('discount_amount', Number(e.target.value))
            }
            className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
          />
        </div>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
          📄 Notes
        </label>
        <textarea
          value={invoice.notes || ''}
          onChange={(e) => handleInputChange('notes', e.target.value)}
          rows={3}
          className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
          placeholder="Thank you for your business! ✨"
        />
      </div>

      {/* Totals */}
      <div className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 dark:from-yellow-900/30 dark:via-pink-900/30 dark:to-purple-900/30 p-6 rounded-2xl mb-6 border-4 border-purple-400 relative">
        <div className="flex justify-between mb-3">
          <span className="text-purple-800 dark:text-purple-200 font-bold">Subtotal:</span>
          <span className="font-bold text-purple-900 dark:text-purple-100 text-lg">₹{(invoice.subtotal || 0).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-3">
          <span className="text-purple-800 dark:text-purple-200 font-bold">
            Tax ({invoice.tax_percent || 0}%):
          </span>
          <span className="font-bold text-purple-900 dark:text-purple-100 text-lg">
            ₹{calculateTax(invoice.subtotal || 0, invoice.tax_percent || 0).toFixed(2)}
          </span>
        </div>
        {(invoice.discount_amount || 0) > 0 && (
          <div className="flex justify-between mb-3">
            <span className="text-purple-800 dark:text-purple-200 font-bold">Discount:</span>
            <span className="font-bold text-red-600 dark:text-red-400 text-lg">
              -₹{(invoice.discount_amount || 0).toFixed(2)}
            </span>
          </div>
        )}
        <div className="flex justify-between pt-3 border-t-4 border-purple-400">
          <span className="text-xl font-bold text-purple-900 dark:text-purple-100">💵 Total:</span>
          <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            ₹{(invoice.total || 0).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="retro-button px-8 py-3 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 dark:from-green-600 dark:via-emerald-600 dark:to-teal-600 text-white rounded-xl font-bold disabled:opacity-50"
        >
          {isSaving ? '💾 Saving...' : '💾 Save Invoice'}
        </button>
        <button
          onClick={handlePrint}
          className="retro-button px-8 py-3 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 dark:from-blue-600 dark:via-indigo-600 dark:to-purple-600 text-white rounded-xl font-bold"
        >
          🖨️ Print
        </button>
        <button
          onClick={handleDownloadPDF}
          className="retro-button px-8 py-3 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 dark:from-purple-600 dark:via-pink-600 dark:to-red-600 text-white rounded-xl font-bold"
        >
          📥 Download PDF
        </button>
      </div>
    </div>
  );
}

