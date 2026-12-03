import { NextResponse } from 'next/server';
import { z } from 'zod';
import { connect } from './db';
export const mem: Record<string, any[]> = { audit: [] };
const seen = new Set<string>();
export function crud(name: string, schema: z.ZodTypeAny, model: () => any, prep: (d: any) => any = d => d) {
  return {
    GET: async (req: Request) => {
      const page = Math.max(1, +(new URL(req.url).searchParams.get('page') || 1)), size = 20;
      if (await connect()) return NextResponse.json({ source: 'mongodb', page, items: await model().find().sort({ createdAt: -1 }).skip((page - 1) * size).limit(size).lean() });
      return NextResponse.json({ source: 'demo-memory', page, items: (mem[name] || []).slice((page - 1) * size, page * size) });
    },
    POST: async (req: Request) => {
      const key = req.headers.get('idempotency-key') || '';
      const p = schema.safeParse(await req.json().catch(() => null));
      if (!p.success) return NextResponse.json({ error: p.error.flatten() }, { status: 400 });
      if (key && seen.has(name + key)) return NextResponse.json({ duplicate: true });
      if (key) seen.add(name + key);
      const doc = { ...prep(p.data), createdAt: new Date().toISOString() };
      mem.audit.unshift({ at: doc.createdAt, action: 'create', entity: name, by: 'demo-user' });
      if (await connect()) return NextResponse.json({ source: 'mongodb', item: await model().create(doc) }, { status: 201 });
      (mem[name] = mem[name] || []).unshift(doc);
      return NextResponse.json({ source: 'demo-memory', item: doc }, { status: 201 });
    },
  };
}
