import { NextResponse } from 'next/server';
import mongoose, { Schema } from 'mongoose';
import { connect } from '@/lib/db';
export const dynamic = 'force-dynamic';
let mem: any = null;
const M = () => mongoose.models.DemoState || mongoose.model('DemoState', new Schema({ key: String, data: Schema.Types.Mixed }, { timestamps: true }));
export async function GET() {
  if (await connect()) { const d: any = await M().findOne({ key: 'main' }).lean(); return NextResponse.json({ source: 'mongodb', state: d?.data ?? null }); }
  return NextResponse.json({ source: 'demo-memory', state: mem });
}
export async function PUT(req: Request) {
  const text = await req.text();
  if (text.length > 900000) return NextResponse.json({ error: 'too large' }, { status: 413 });
  let s: any;
  try { s = JSON.parse(text, (_k, v) => (typeof v === 'string' ? v.replace(/[<>]/g, '') : v)); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  if (!Array.isArray(s?.orders) || !Array.isArray(s?.ptx) || !Array.isArray(s?.feed)) return NextResponse.json({ error: 'invalid state' }, { status: 400 });
  if (await connect()) { await M().updateOne({ key: 'main' }, { data: s }, { upsert: true }); return NextResponse.json({ ok: true, source: 'mongodb' }); }
  mem = s; return NextResponse.json({ ok: true, source: 'demo-memory' });
}
export async function DELETE() {
  if (await connect()) await M().deleteOne({ key: 'main' }); else mem = null;
  return NextResponse.json({ ok: true });
}
