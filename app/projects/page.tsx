'use client';

import { useEffect, useState } from 'react';

interface Project {
  name: string;
  location: string;
  goal: string;
  status: string;
  timeline: string;
  nextSteps: string;
  deployed?: string;
  github?: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        if (data.success) {
          setProjects(data.projects);
        }
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
    const interval = setInterval(fetchProjects, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Projects</h1>
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('active') || statusLower.includes('progress')) {
      return 'bg-green-900 text-green-300 border-green-700';
    }
    if (statusLower.includes('paused') || statusLower.includes('parked')) {
      return 'bg-yellow-900 text-yellow-300 border-yellow-700';
    }
    if (statusLower.includes('planning') || statusLower.includes('planned')) {
      return 'bg-blue-900 text-blue-300 border-blue-700';
    }
    return 'bg-gray-900 text-gray-300 border-gray-700';
  };

  const getProjectIcon = (name: string) => {
    const nameLower = name.toLowerCase();
    if (nameLower.includes('trading') || nameLower.includes('ibkr')) return '📈';
    if (nameLower.includes('smart') || nameLower.includes('home')) return '🏠';
    if (nameLower.includes('study') || nameLower.includes('med')) return '🎓';
    if (nameLower.includes('neethu') || nameLower.includes('dr')) return '👩‍⚕️';
    if (nameLower.includes('dashboard')) return '📊';
    return '📁';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Projects</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.name} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold">
                {getProjectIcon(project.name)} {project.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </h3>
              <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
            
            <p className="text-gray-400 text-sm mb-4">{project.goal}</p>
            
            <div className="space-y-2 text-xs text-gray-500">
              <div>
                <span className="font-medium text-gray-400">Timeline:</span> {project.timeline}
              </div>
              {project.nextSteps && project.nextSteps !== 'None listed' && (
                <div>
                  <span className="font-medium text-gray-400">Next Steps:</span>
                  <p className="text-gray-500 mt-1">{project.nextSteps}</p>
                </div>
              )}
              {project.deployed && (
                <div>
                  <span className="font-medium text-gray-400">Deployed:</span>
                  <a href={project.deployed.startsWith('http') ? project.deployed : `https://${project.deployed}`} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-blue-400 hover:underline ml-1">
                    {project.deployed}
                  </a>
                </div>
              )}
              {project.github && (
                <div>
                  <span className="font-medium text-gray-400">GitHub:</span>
                  <a href={project.github.startsWith('http') ? project.github : `https://${project.github}`} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-blue-400 hover:underline ml-1">
                    Repository →
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No projects found</p>
        </div>
      )}
    </div>
  );
}
