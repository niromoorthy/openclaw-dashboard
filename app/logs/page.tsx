export default function Logs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Communication Logs</h1>
      
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <span className="text-3xl">🤓</span>
            </div>
            <div className="flex-1 bg-blue-900/20 p-4 rounded-lg border border-blue-800">
              <p className="text-sm font-medium mb-1">Soni</p>
              <p className="text-gray-300">Research task: Top 3 ASX Technology Stocks</p>
              <p className="text-xs text-gray-500 mt-2">10 minutes ago</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <span className="text-3xl">🤖</span>
            </div>
            <div className="flex-1 bg-purple-900/20 p-4 rounded-lg border border-purple-800">
              <p className="text-sm font-medium mb-1">Qwen</p>
              <p className="text-gray-300">Completed analysis. Found: XRO, WTC, ATO</p>
              <details className="mt-2">
                <summary className="text-xs text-blue-400 cursor-pointer">Show chain of thought</summary>
                <div className="mt-2 text-xs text-gray-400 bg-gray-900 p-2 rounded">
                  Analyzing ASX tech stocks... Checking market caps... Validating tickers...
                </div>
              </details>
              <p className="text-xs text-gray-500 mt-2">7 minutes ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
