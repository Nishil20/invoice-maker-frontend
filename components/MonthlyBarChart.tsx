import { AnalyticsData } from '@/types/invoice';

interface MonthlyBarChartProps {
  data: AnalyticsData;
}

export default function MonthlyBarChart({ data }: MonthlyBarChartProps) {
  const maxValue = Math.max(...data.monthlyTotals.map((m) => m.total), 1);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">
        Monthly Revenue (Current Year)
      </h3>

      {data.monthlyTotals.every((m) => m.total === 0) ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">No revenue data yet</p>
      ) : (
        <div className="flex items-end justify-between gap-2 h-64">
          {data.monthlyTotals.map((month) => {
            const heightPercent = maxValue > 0 ? (month.total / maxValue) * 100 : 0;

            return (
              <div key={month.month} className="flex-1 flex flex-col items-center">
                {/* Bar */}
                <div className="w-full flex items-end justify-center" style={{ height: '200px' }}>
                  <div
                    className="w-full bg-blue-500 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors rounded-t relative group cursor-pointer"
                    style={{ height: `${heightPercent}%` }}
                  >
                    {/* Tooltip */}
                    {month.total > 0 && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                        ₹{month.total.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Month Label */}
                <div className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-400 text-center">
                  {month.month}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center">
        Hover over bars to see exact amounts
      </div>
    </div>
  );
}

