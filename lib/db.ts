import mongoose from 'mongoose';
let c: Promise<typeof mongoose> | null = null;
export async function connect(): Promise<boolean> {
  const uri = process.env.MONGODB_URI; if (!uri) return false;
  try { c = c || mongoose.connect(uri); await c; return true; } catch { c = null; return false; }
}
