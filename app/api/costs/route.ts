import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

interface CostData {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
  total: number;
}

interface Usage {
  cost?: CostData;
}

interface Message {
  timestamp: string;
  message?: {
    model?: string;
    usage?: Usage;
  };
}

interface DayCosts {
  soni: number;
  qwen: number;
  total: number;
  messages: number;
}

interface AggregatedCosts {
  today: DayCosts;
  yesterday: DayCosts;
  week: DayCosts;
  month: DayCosts;
}

export async function GET() {
  try {
    const sessionsDir = '/home/node/.openclaw/agents/main/sessions';
    const files = fs.readdirSync(sessionsDir).filter(f => f.endsWith('.jsonl'));
    
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const costs: AggregatedCosts = {
      today: { soni: 0, qwen: 0, total: 0, messages: 0 },
      yesterday: { soni: 0, qwen: 0, total: 0, messages: 0 },
      week: { soni: 0, qwen: 0, total: 0, messages: 0 },
      month: { soni: 0, qwen: 0, total: 0, messages: 0 }
    };
    
    // Process each session file
    for (const file of files) {
      const filePath = path.join(sessionsDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const lines = content.trim().split('\n').filter(l => l);
      
      for (const line of lines) {
        try {
          const entry: Message = JSON.parse(line);
          if (!entry.message?.usage?.cost) continue;
          
          const msgDate = new Date(entry.timestamp);
          const msgDateStr = msgDate.toISOString().split('T')[0];
          const cost = entry.message.usage.cost.total;
          const model = entry.message.model || '';
          
          // Determine if it's Soni (Claude) or Qwen (Ollama)
          const isSoni = model.includes('claude') || model.includes('sonnet') || model.includes('opus');
          const isQwen = model.includes('ollama') || model.includes('qwen') || model.includes('ordo');
          
          // Aggregate by time period
          if (msgDateStr === today) {
            costs.today.total += cost;
            costs.today.messages++;
            if (isSoni) costs.today.soni += cost;
            if (isQwen) costs.today.qwen += cost;
          }
          
          if (msgDateStr === yesterday) {
            costs.yesterday.total += cost;
            costs.yesterday.messages++;
            if (isSoni) costs.yesterday.soni += cost;
            if (isQwen) costs.yesterday.qwen += cost;
          }
          
          if (msgDate >= weekAgo) {
            costs.week.total += cost;
            costs.week.messages++;
            if (isSoni) costs.week.soni += cost;
            if (isQwen) costs.week.qwen += cost;
          }
          
          if (msgDate >= monthAgo) {
            costs.month.total += cost;
            costs.month.messages++;
            if (isSoni) costs.month.soni += cost;
            if (isQwen) costs.month.qwen += cost;
          }
        } catch (parseError) {
          // Skip malformed lines
          continue;
        }
      }
    }
    
    // Round to 4 decimal places
    const round = (n: number) => Math.round(n * 10000) / 10000;
    Object.keys(costs).forEach(period => {
      const p = costs[period as keyof AggregatedCosts];
      p.soni = round(p.soni);
      p.qwen = round(p.qwen);
      p.total = round(p.total);
    });
    
    return NextResponse.json({
      success: true,
      costs,
      lastUpdated: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Cost aggregation error:', error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
