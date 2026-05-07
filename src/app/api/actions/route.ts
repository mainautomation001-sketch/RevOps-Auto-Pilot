import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(): Promise<Response> {
  return new Promise((resolve) => {
    const db = getDb();
    const query = `
      SELECT a.event_id, a.agent_id, a.tool_name, a.decision, a.anomaly_score, a.timestamp, ag.name as agent_name
      FROM action_events a
      JOIN agents ag ON a.agent_id = ag.id
      ORDER BY a.timestamp DESC
      LIMIT 100
    `;
    db.all(query, (err, rows) => {
      db.close();
      if (err) {
        return resolve(NextResponse.json({ error: 'Failed to fetch action events' }, { status: 500 }));
      }
      resolve(NextResponse.json(rows));
    });
  });
}
