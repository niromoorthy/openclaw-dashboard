'use client';

import { useEffect, useState } from 'react';

interface DayCosts {
  soni: number;
  qwen: number;
  total: number;
  messages: number;
}

interface CostsData {
  today: DayCosts;
  yesterday: DayCosts;
  week: DayCosts;
  month: DayCosts;
}

export default function Metrics() {
  const [costs, setCosts] = useState<CostsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCosts = async () => {
      try {
        const res = await fetch('/api/costs');
        const data = await res.json();
        if (data.success) {
          setCosts(data.costs);
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchCosts();
    // Refresh every 30 seconds
    const interval = setInterval(fetchCosts, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Metrics & Cost</h1>
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Metrics & Cost</h1>
        <p className="text-red-400">Error: {error}</p>
      </div>
    );
  }

  if (!costs) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Metrics & Cost</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold mb-4">💰 Today</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Soni (Claude)</span>
              <span className="font-bold text-green-400">${costs.today.soni.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Qwen (Local)</span>
              <span className="font-bold text-blue-400">${costs.today.qwen.toFixed(4)}</span>
            </div>
            <div className="pt-2 border-t border-gray-700 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">${costs.today.total.toFixed(4)}</span>
            </div>
            <div className="text-xs text-gray-500">{costs.today.messages} messages</div>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold mb-4">📅 Yesterday</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Soni</span>
              <span className="font-bold text-green-400">${costs.yesterday.soni.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Qwen</span>
              <span className="font-bold text-blue-400">${costs.yesterday.qwen.toFixed(4)}</span>
            </div>
            <div className="pt-2 border-t border-gray-700 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">${costs.yesterday.total.toFixed(4)}</span>
            </div>
            <div className="text-xs text-gray-500">{costs.yesterday.messages} messages</div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold mb-4">📊 Last 7 Days</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Soni</span>
              <span className="font-bold text-green-400">${costs.week.soni.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Qwen</span>
              <span className="font-bold text-blue-400">${costs.week.qwen.toFixed(4)}</span>
            </div>
            <div className="pt-2 border-t border-gray-700 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">${costs.week.total.toFixed(4)}</span>
            </div>
            <div className="text-xs text-gray-500">{costs.week.messages} messages</div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold mb-4">📈 Last 30 Days</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Soni</span>
              <span className="font-bold text-green-400">${costs.month.soni.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Qwen</span>
              <span className="font-bold text-blue-400">${costs.month.qwen.toFixed(4)}</span>
            </div>
            <div className="pt-2 border-t border-gray-700 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">${costs.month.total.toFixed(4)}</span>
            </div>
            <div className="text-xs text-gray-500">{costs.month.messages} messages</div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-bold mb-4">💡 Cost Insights</h3>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start gap-3">
            <span className="text-2xl">📉</span>
            <div>
              <p className="font-medium">Soni (Claude) Cost Optimization</p>
              <p className="text-xs text-gray-400">
                Today: ${costs.today.soni.toFixed(4)} ({costs.today.messages} msgs) 
                = ${(costs.today.soni / Math.max(costs.today.messages, 1)).toFixed(6)}/msg avg
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🆓</span>
            <div>
              <p className="font-medium">Qwen is Free (Local Compute)</p>
              <p className="text-xs text-gray-400">
                Route non-critical tasks to Qwen to minimize API costs
              </p>
            </div>
          </div>
          {costs.today.total > 1 && (
            <div className="flex items-start gap-3 p-3 bg-yellow-900/20 rounded border border-yellow-700">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-medium text-yellow-400">High Cost Alert</p>
                <p className="text-xs text-gray-400">
                  Today's cost exceeded $1.00. Consider delegating more to Qwen.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
