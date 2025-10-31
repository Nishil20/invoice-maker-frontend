'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Invoice } from '@/types/invoice';
import { deleteInvoice, clearAllInvoices } from '@/lib/storage';
import dayjs from 'dayjs';

interface InvoiceListProps {
  invoices: Invoice[];
  onUpdate: () => void;
}

type SortField = 'date' | 'customer' | 'total';
type SortDirection = 'asc' | 'desc';

export default function InvoiceList({ invoices, onUpdate }: InvoiceListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedInvoices = useMemo(() => {
    const filtered = invoices.filter((invoice) => {
      // Search filter
      if (
        searchTerm &&
        !invoice.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !invoice.invoice_number.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }

      // Date range filter
      if (dateFrom && dayjs(invoice.date).isBefore(dayjs(dateFrom))) {
        return false;
      }
      if (dateTo && dayjs(invoice.date).isAfter(dayjs(dateTo))) {
        return false;
      }

      // Amount range filter
      if (minAmount && invoice.total < Number(minAmount)) {
        return false;
      }
      if (maxAmount && invoice.total > Number(maxAmount)) {
        return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'date':
          comparison = dayjs(a.date).unix() - dayjs(b.date).unix();
          break;
        case 'customer':
          comparison = a.customer_name.localeCompare(b.customer_name);
          break;
        case 'total':
          comparison = a.total - b.total;
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [invoices, searchTerm, dateFrom, dateTo, minAmount, maxAmount, sortField, sortDirection]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      deleteInvoice(id);
      onUpdate();
    }
  };

  const handleClearAll = () => {
    if (
      confirm(
        'Are you sure you want to delete ALL invoices? This action cannot be undone.'
      )
    ) {
      clearAllInvoices();
      onUpdate();
    }
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  return (
    <div>
      {/* Filters Toggle Button */}
      <div className="mb-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="retro-button flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 dark:from-yellow-600 dark:via-orange-600 dark:to-pink-600 text-purple-800 dark:text-purple-100 rounded-xl font-bold"
        >
          <svg
            className={`w-5 h-5 transition-transform ${showFilters ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          {showFilters ? '🙈 Hide Filters' : '🔍 Show Filters'}
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="retro-window-light p-6 rounded-2xl mb-6 transition-all relative">
          <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Filters & Search
          </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              🔎 Search (Customer/Invoice #)
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              📅 Date From
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              📅 Date To
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              💰 Min Amount
            </label>
            <input
              type="number"
              value={minAmount}
              onChange={(e) => setMinAmount(e.target.value)}
              placeholder="0"
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 dark:text-purple-300 mb-2">
              💰 Max Amount
            </label>
            <input
              type="number"
              value={maxAmount}
              onChange={(e) => setMaxAmount(e.target.value)}
              placeholder="No limit"
              className="retro-input w-full px-4 py-2 rounded-lg font-semibold"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setDateFrom('');
                setDateTo('');
                setMinAmount('');
                setMaxAmount('');
              }}
              className="retro-button w-full px-4 py-2 bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 text-gray-800 dark:text-gray-100 rounded-lg font-bold"
            >
              🧹 Clear
            </button>
          </div>
        </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <p className="text-purple-700 dark:text-purple-300 font-bold text-lg">
          📋 Showing {filteredAndSortedInvoices.length} of {invoices.length} invoices
        </p>
        {invoices.length > 0 && (
          <button
            onClick={handleClearAll}
            className="retro-button px-6 py-2 bg-gradient-to-r from-red-400 to-pink-400 dark:from-red-600 dark:to-pink-600 text-white rounded-lg font-bold"
          >
            🗑️ Clear All
          </button>
        )}
      </div>

      {/* Invoice List */}
      {filteredAndSortedInvoices.length === 0 ? (
        <div className="retro-window-light rounded-2xl p-12 text-center relative">
          <div className="absolute top-4 left-4 text-4xl">😴</div>
          <div className="absolute top-4 right-4 text-4xl">💭</div>
          <p className="text-purple-700 dark:text-purple-300 text-xl font-bold">
            {invoices.length === 0
              ? '✨ No invoices yet. Create your first invoice! ✨'
              : '🔍 No invoices match your filters. Try adjusting them!'}
          </p>
        </div>
      ) : (
        <div className="retro-window-light rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 dark:from-pink-900/50 dark:via-purple-900/50 dark:to-blue-900/50 border-b-4 border-purple-400">
                <tr>
                  <th
                    className="px-4 sm:px-6 py-4 text-left text-sm font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wider cursor-pointer hover:bg-purple-200 dark:hover:bg-purple-800/50 transition-colors"
                    onClick={() => toggleSort('date')}
                  >
                    📅 Date {sortField === 'date' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wider">
                    🔢 Invoice #
                  </th>
                  <th
                    className="px-4 sm:px-6 py-4 text-left text-sm font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wider cursor-pointer hover:bg-purple-200 dark:hover:bg-purple-800/50 transition-colors"
                    onClick={() => toggleSort('customer')}
                  >
                    👤 Customer{' '}
                    {sortField === 'customer' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th
                    className="px-4 sm:px-6 py-4 text-right text-sm font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wider cursor-pointer hover:bg-purple-200 dark:hover:bg-purple-800/50 transition-colors"
                    onClick={() => toggleSort('total')}
                  >
                    💵 Total {sortField === 'total' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-sm font-bold text-purple-800 dark:text-purple-200 uppercase tracking-wider">
                    ⚡ Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-purple-200 dark:divide-purple-700">
                {filteredAndSortedInvoices.map((invoice, index) => (
                  <tr 
                    key={invoice.id} 
                    className={`hover:bg-gradient-to-r hover:from-pink-100 hover:via-purple-100 hover:to-blue-100 dark:hover:from-pink-900/30 dark:hover:via-purple-900/30 dark:hover:to-blue-900/30 transition-colors ${
                      index % 2 === 0 ? 'bg-white/50 dark:bg-purple-900/10' : 'bg-purple-50/50 dark:bg-purple-900/20'
                    }`}
                  >
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-purple-900 dark:text-purple-100 font-semibold">
                      {dayjs(invoice.date).format('MMM DD, YYYY')}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600 dark:text-blue-400">
                      {invoice.invoice_number}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-purple-900 dark:text-purple-100 font-semibold">
                      {invoice.customer_name}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-purple-900 dark:text-purple-100 text-right font-bold">
                      ₹{invoice.total.toFixed(2)}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-bold">
                      <Link
                        href={`/invoices/${invoice.id}`}
                        className="inline-block px-3 py-1 bg-gradient-to-r from-blue-300 to-cyan-300 dark:from-blue-600 dark:to-cyan-600 text-purple-800 dark:text-purple-100 rounded-md hover:shadow-lg transition-all mr-2 border-2 border-purple-400"
                      >
                        👁️ View
                      </Link>
                      <button
                        onClick={() => handleDelete(invoice.id)}
                        className="inline-block px-3 py-1 bg-gradient-to-r from-red-300 to-pink-300 dark:from-red-600 dark:to-pink-600 text-purple-800 dark:text-purple-100 rounded-md hover:shadow-lg transition-all border-2 border-purple-400"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

