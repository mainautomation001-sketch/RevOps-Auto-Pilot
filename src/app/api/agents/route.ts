import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(): Promise<Response> {
  return new Promise((resolve) => {
    const db = getDb();
    db.all('SELECT * FROM agents', (err, rows) => {
      db.close();
      if (err) {
        return resolve(NextResponse.json({ error: 'Failed to fetch agents' }, { status: 500 }));
      }
      resolve(NextResponse.json(rows));
    });
  });
}
