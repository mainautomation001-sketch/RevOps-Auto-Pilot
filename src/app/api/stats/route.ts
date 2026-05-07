import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(): Promise<Response> {
  return new Promise((resolve) => {
    const db = getDb();
    db.get('SELECT * FROM metrics ORDER BY id DESC LIMIT 1', (err, row) => {
      db.close();
      if (err) {
        return resolve(NextResponse.json({ error: 'Failed to fetch metrics' }, { status: 500 }));
      }
      resolve(NextResponse.json(row));
    });
  });
}
