export default function Projects() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Projects</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
          <h3 className="text-xl font-bold mb-2">📈 IBKR Trading</h3>
          <p className="text-gray-400 text-sm mb-4">$1K → $2K trading challenge with Interactive Brokers</p>
          <div className="flex gap-2 text-xs">
            <span className="px-2 py-1 bg-green-900 text-green-300 rounded">Active</span>
            <span className="px-2 py-1 bg-blue-900 text-blue-300 rounded">Trading</span>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
          <h3 className="text-xl font-bold mb-2">🏠 Smart Home Platform</h3>
          <p className="text-gray-400 text-sm mb-4">Home automation and IoT management system</p>
          <div className="flex gap-2 text-xs">
            <span className="px-2 py-1 bg-yellow-900 text-yellow-300 rounded">In Progress</span>
            <span className="px-2 py-1 bg-purple-900 text-purple-300 rounded">IoT</span>
          </div>
        </div>
      </div>
    </div>
  );
}
