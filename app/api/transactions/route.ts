export const dynamic = 'force-dynamic';
import { crud } from '@/lib/crud';
import { tx } from '@/lib/schemas';
import { Transactions } from '@/lib/models';
export const { GET, POST } = crud('transactions', tx, Transactions);
