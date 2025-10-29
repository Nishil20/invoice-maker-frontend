'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import InvoicePreview from '@/components/InvoicePreview';
import { getInvoiceById } from '@/lib/storage';
import { getBusinessSettings } from '@/lib/settings';
import { Invoice, BusinessSettings } from '@/types/invoice';

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [businessSettings, setBusinessSettings] = useState<BusinessSettings | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    const loadedInvoice = getInvoiceById(id);
    const loadedSettings = getBusinessSettings();

    if (!loadedInvoice) {
      router.push('/invoices');
      return;
    }

    setInvoice(loadedInvoice);
    setBusinessSettings(loadedSettings);
    setIsLoading(false);
  }, [params.id, router]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-500">Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (!invoice || !businessSettings) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 print:hidden">
        <Link
          href="/invoices"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Invoices
        </Link>
      </div>

      <InvoicePreview invoice={invoice} businessSettings={businessSettings} />
    </div>
  );
}

