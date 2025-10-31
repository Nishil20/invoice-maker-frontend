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
        <div className="retro-window-light rounded-2xl p-12 text-center relative">
          <div className="absolute top-4 left-4 text-4xl floating">⏳</div>
          <div className="absolute top-4 right-4 text-4xl sparkle">✨</div>
          <p className="text-purple-700 dark:text-purple-300 text-xl font-bold">Loading invoices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="retro-window-light rounded-2xl p-8 mb-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Your Invoices
            </h1>
            <p className="text-lg text-purple-700 dark:text-purple-300 font-semibold">
              Create beautiful invoices in seconds
            </p>
          </div>
          <Link
            href="/create"
            className="retro-button px-8 py-4 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 dark:from-pink-600 dark:via-purple-600 dark:to-blue-600 text-white rounded-xl hover:shadow-xl flex items-center gap-2 text-lg"
          >
            <span className="text-xl">+</span>
            New Invoice
          </Link>
        </div>
      </div>

      <InvoiceList invoices={invoices} onUpdate={loadInvoices} />
    </div>
  );
}

