export const dynamic = 'force-dynamic';
import { crud } from '@/lib/crud';
import { order } from '@/lib/schemas';
import { Orders } from '@/lib/models';
import { orderTotal } from '@/lib/money';
export const { GET, POST } = crud('orders', order, Orders, d => ({ ...d, total: orderTotal(d.items, d.delivery) }));
