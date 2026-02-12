'use client';

import { useEffect, useState } from 'react';

interface DayCosts {
  soni: number;
  qwen: number;
  total: number;
  messages: number;
}

export default function Home() {
  const [todayCost, setTodayCost] = useState<DayCosts | null>(null);

  useEffect(() => {
    const fetchCosts = async () => {
      try {
        const res = await fetch('/api/costs');
        const data = await res.json();
        if (data.success) {
          setTodayCost(data.costs.today);
        }
      } catch (err) {
        console.error('Failed to fetch costs:', err);
      }
    };

    fetchCosts();
    const interval = setInterval(fetchCosts, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Active Projects</h3>
          <p className="text-3xl font-bold text-white">4</p>
          <p className="text-xs text-gray-500 mt-2">Dashboard, IBKR, Smart Home, StudyMed</p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">BAU Tasks</h3>
          <p className="text-3xl font-bold text-white">3</p>
          <p className="text-xs text-gray-500 mt-2">Calendar, Briefing, Storage</p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Soni Cost (Today)</h3>
          <p className="text-3xl font-bold text-green-400">
            ${todayCost ? todayCost.soni.toFixed(4) : '...'}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {todayCost ? `${todayCost.messages} messages` : 'Loading...'}
          </p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Total Cost (Today)</h3>
          <p className="text-3xl font-bold text-blue-400">
            ${todayCost ? todayCost.total.toFixed(4) : '...'}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Qwen: ${todayCost ? todayCost.qwen.toFixed(4) : '...'} (free)
          </p>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-gray-900 rounded-lg">
            <span className="text-2xl">🤓</span>
            <div className="flex-1">
              <p className="text-sm text-gray-300">Soni sent research task to Qwen</p>
              <p className="text-xs text-gray-500">2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-900 rounded-lg">
            <span className="text-2xl">🤖</span>
            <div className="flex-1">
              <p className="text-sm text-gray-300">Qwen completed ASX stock analysis</p>
              <p className="text-xs text-gray-500">5 minutes ago</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-900 rounded-lg">
            <span className="text-2xl">🤓</span>
            <div className="flex-1">
              <p className="text-sm text-gray-300">Soni created GitHub repo: openclaw-dashboard</p>
              <p className="text-xs text-gray-500">8 minutes ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
