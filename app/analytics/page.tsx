'use client';

import { useState, useEffect } from 'react';
import AnalyticsCards from '@/components/AnalyticsCards';
import MonthlyBarChart from '@/components/MonthlyBarChart';
import { getInvoices } from '@/lib/storage';
import { AnalyticsData } from '@/types/invoice';
import dayjs from 'dayjs';

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const invoices = getInvoices();

    // Calculate total invoices and revenue
    const totalInvoices = invoices.length;
    const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);
    const averageInvoiceAmount =
      totalInvoices > 0 ? totalRevenue / totalInvoices : 0;

    // Calculate top customers
    const customerTotals: { [key: string]: number } = {};
    invoices.forEach((invoice) => {
      if (!customerTotals[invoice.customer_name]) {
        customerTotals[invoice.customer_name] = 0;
      }
      customerTotals[invoice.customer_name] += invoice.total;
    });

    const topCustomers = Object.entries(customerTotals)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    // Calculate monthly totals for current year
    const currentYear = dayjs().year();
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    const monthlyTotals = monthNames.map((month, index) => {
      const total = invoices
        .filter((inv) => {
          const invDate = dayjs(inv.date);
          return invDate.year() === currentYear && invDate.month() === index;
        })
        .reduce((sum, inv) => sum + inv.total, 0);

      return { month, total };
    });

    setAnalyticsData({
      totalInvoices,
      totalRevenue,
      averageInvoiceAmount,
      topCustomers,
      monthlyTotals,
    });

    setIsLoading(false);
  }, []);

  if (isLoading || !analyticsData) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-500">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">Analytics Dashboard</h1>

      <AnalyticsCards data={analyticsData} />

      <div className="mt-8">
        <MonthlyBarChart data={analyticsData} />
      </div>
    </div>
  );
}

