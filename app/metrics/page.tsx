export default function Metrics() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Metrics & Cost</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold mb-4">Daily API Cost</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Soni (Claude)</span>
              <span className="font-bold text-green-400">$0.15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Qwen (Local)</span>
              <span className="font-bold text-blue-400">$0.00</span>
            </div>
            <div className="pt-2 border-t border-gray-700 flex justify-between">
              <span className="font-bold">Total Today</span>
              <span className="font-bold">$0.15</span>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold mb-4">Task Stats</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Tasks Completed</span>
              <span className="font-bold">12</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Avg. Response Time</span>
              <span className="font-bold">45s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Success Rate</span>
              <span className="font-bold text-green-400">91%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
