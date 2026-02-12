import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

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

export async function GET() {
  try {
    const projectsDir = '/home/node/.openclaw/workspace/projects';
    const entries = fs.readdirSync(projectsDir, { withFileTypes: true });
    
    const projects: Project[] = [];
    
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (entry.name === 'openclaw-dashboard') continue; // Skip self
      
      const readmePath = path.join(projectsDir, entry.name, 'README.md');
      
      if (fs.existsSync(readmePath)) {
        const content = fs.readFileSync(readmePath, 'utf-8');
        
        // Parse README for key info
        const project: Project = {
          name: entry.name,
          location: entry.name + '/',
          goal: extractField(content, 'Goal') || 'No goal defined',
          status: extractField(content, 'Status') || 'Unknown',
          timeline: extractField(content, 'Timeline') || 'Not specified',
          nextSteps: extractNextSteps(content) || 'None listed'
        };
        
        // Check for deployed URLs
        const deployed = extractField(content, 'Website') || extractField(content, 'Deployed');
        if (deployed) project.deployed = deployed;
        
        const github = extractField(content, 'GitHub') || extractField(content, 'Repository');
        if (github) project.github = github;
        
        projects.push(project);
      }
    }
    
    return NextResponse.json({
      success: true,
      projects,
      count: projects.length
    });
    
  } catch (error) {
    console.error('Projects API error:', error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

function extractField(content: string, field: string): string | null {
  // Look for "**Field:** value" pattern
  const regex = new RegExp(`\\*\\*${field}:\\*\\*\\s*(.+?)(?:\\n|$)`, 'i');
  const match = content.match(regex);
  return match ? match[1].trim() : null;
}

function extractNextSteps(content: string): string | null {
  // Look for "Next steps:" or "**Next steps:**" section
  const regex = /\*\*Next steps:\*\*\s*\n((?:- .+\n?)+)/i;
  const match = content.match(regex);
  if (match) {
    return match[1].trim().split('\n').join(' • ');
  }
  return null;
}
