export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { mem } from '@/lib/crud';
export const GET = () => NextResponse.json({ items: mem.audit.slice(0, 100) });
