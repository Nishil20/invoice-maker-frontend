'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import InvoiceList from '@/components/InvoiceList';
import { getInvoices } from '@/lib/storage';
import { Invoice } from '@/types/invoice';

export default function Home() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadInvoices = () => {
    setInvoices(getInvoices());
    setIsLoading(false);
  };

  useEffect(() => {
    loadInvoices();
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-500">Loading invoices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Invoices</h1>
        <Link
          href="/create"
          className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
        >
          + New Invoice
        </Link>
      </div>

      <InvoiceList invoices={invoices} onUpdate={loadInvoices} />
    </div>
  );
}

