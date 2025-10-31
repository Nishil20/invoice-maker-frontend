import { AnalyticsData } from '@/types/invoice';

interface AnalyticsCardsProps {
  data: AnalyticsData;
}

export default function AnalyticsCards({ data }: AnalyticsCardsProps) {
  return (
    <div>
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="retro-window-light rounded-2xl p-6 relative overflow-hidden">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300 mb-2 uppercase tracking-wide">
            📋 Total Invoices
          </h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
            {data.totalInvoices}
          </p>
        </div>

        <div className="retro-window-light rounded-2xl p-6 relative overflow-hidden">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300 mb-2 uppercase tracking-wide">
            💵 Total Revenue
          </h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
            ₹{data.totalRevenue.toFixed(2)}
          </p>
        </div>

        <div className="retro-window-light rounded-2xl p-6 relative overflow-hidden">
          <h3 className="text-sm font-bold text-purple-700 dark:text-purple-300 mb-2 uppercase tracking-wide">
            📈 Average Invoice
          </h3>
          <p className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            ₹{data.averageInvoiceAmount.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Top Customers */}
      <div className="retro-window-light rounded-2xl p-6 relative">
        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          Top 5 Customers
        </h3>
        {data.topCustomers.length === 0 ? (
          <div className="text-center py-8 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 text-4xl">😴</div>
            <p className="text-purple-700 dark:text-purple-300 font-bold text-lg mt-12">No customer data yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white/50 dark:bg-purple-900/20 rounded-xl border-3 border-purple-400 p-3">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 dark:from-pink-900/50 dark:via-purple-900/50 dark:to-blue-900/50">
                  <th className="px-4 py-3 text-left text-sm font-bold text-purple-800 dark:text-purple-200 uppercase">
                    🏅 Rank
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-bold text-purple-800 dark:text-purple-200 uppercase">
                    👤 Customer Name
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-bold text-purple-800 dark:text-purple-200 uppercase">
                    💰 Total Billed
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.topCustomers.map((customer, index) => (
                  <tr 
                    key={index} 
                    className={`border-b-2 border-purple-200 dark:border-purple-700 hover:bg-gradient-to-r hover:from-pink-100 hover:via-purple-100 hover:to-blue-100 dark:hover:from-pink-900/30 dark:hover:via-purple-900/30 dark:hover:to-blue-900/30 transition-colors ${
                      index % 2 === 0 ? 'bg-white/50 dark:bg-purple-900/10' : 'bg-purple-50/50 dark:bg-purple-900/20'
                    }`}
                  >
                    <td className="px-4 py-3 text-sm text-purple-900 dark:text-purple-100 font-bold">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </td>
                    <td className="px-4 py-3 text-sm text-purple-900 dark:text-purple-100 font-semibold">
                      {customer.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-purple-900 dark:text-purple-100 text-right font-bold">
                      ₹{customer.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

