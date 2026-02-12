export default function Board() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Kanban Board</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="font-bold mb-4 text-gray-300">📋 To Do</h3>
          <div className="space-y-3">
            <div className="bg-gray-900 p-3 rounded border border-gray-700">
              <p className="font-medium text-sm">Build cost tracking system</p>
              <p className="text-xs text-gray-400 mt-1">Assigned: Qwen</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="font-bold mb-4 text-yellow-400">⚙️ In Progress</h3>
          <div className="space-y-3">
            <div className="bg-gray-900 p-3 rounded border border-yellow-700">
              <p className="font-medium text-sm">OpenClaw Dashboard</p>
              <p className="text-xs text-gray-400 mt-1">Assigned: Both</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="font-bold mb-4 text-green-400">✅ Done</h3>
          <div className="space-y-3">
            <div className="bg-gray-900 p-3 rounded border border-green-700">
              <p className="font-medium text-sm">GitHub repo creation</p>
              <p className="text-xs text-gray-400 mt-1">Assigned: Soni</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
