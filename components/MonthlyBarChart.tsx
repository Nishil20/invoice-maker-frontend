import { AnalyticsData } from '@/types/invoice';

interface MonthlyBarChartProps {
  data: AnalyticsData;
}

export default function MonthlyBarChart({ data }: MonthlyBarChartProps) {
  const maxValue = Math.max(...data.monthlyTotals.map((m) => m.total), 1);

  return (
    <div className="retro-window-light rounded-2xl p-6 relative">
      <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Monthly Revenue (Current Year)
      </h3>

      {data.monthlyTotals.every((m) => m.total === 0) ? (
        <div className="text-center py-12 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-5xl">😴</div>
          <p className="text-purple-700 dark:text-purple-300 font-bold text-lg mt-16">No revenue data yet</p>
        </div>
      ) : (
        <div className="flex items-end justify-between gap-2 h-64 bg-white/50 dark:bg-purple-900/20 rounded-xl border-3 border-purple-400 p-4">
          {data.monthlyTotals.map((month, idx) => {
            const heightPercent = maxValue > 0 ? (month.total / maxValue) * 100 : 0;
            const gradients = [
              'from-pink-400 to-pink-500',
              'from-purple-400 to-purple-500',
              'from-blue-400 to-blue-500',
              'from-cyan-400 to-cyan-500',
              'from-teal-400 to-teal-500',
              'from-green-400 to-green-500',
              'from-yellow-400 to-yellow-500',
              'from-orange-400 to-orange-500',
              'from-red-400 to-red-500',
              'from-pink-400 to-pink-500',
              'from-purple-400 to-purple-500',
              'from-blue-400 to-blue-500',
            ];

            return (
              <div key={month.month} className="flex-1 flex flex-col items-center">
                {/* Bar */}
                <div className="w-full flex items-end justify-center" style={{ height: '200px' }}>
                  <div
                    className={`w-full bg-gradient-to-t ${gradients[idx]} hover:shadow-lg transition-all rounded-t-lg relative group cursor-pointer border-2 border-purple-400`}
                    style={{ height: `${heightPercent}%` }}
                  >
                    {/* Tooltip */}
                    {month.total > 0 && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 border-2 border-purple-300">
                        💰 ₹{month.total.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Month Label */}
                <div className="mt-2 text-xs font-bold text-purple-800 dark:text-purple-200 text-center">
                  {month.month}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 text-sm text-purple-700 dark:text-purple-300 text-center font-bold">
        Hover over bars to see exact amounts
      </div>
    </div>
  );
}

