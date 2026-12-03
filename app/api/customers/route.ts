export const dynamic = 'force-dynamic';
import { crud } from '@/lib/crud';
import { customer } from '@/lib/schemas';
import { Customers } from '@/lib/models';
export const { GET, POST } = crud('customers', customer, Customers);
