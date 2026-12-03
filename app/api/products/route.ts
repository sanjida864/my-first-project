export const dynamic = 'force-dynamic';
import { crud } from '@/lib/crud';
import { product } from '@/lib/schemas';
import { Products } from '@/lib/models';
export const { GET, POST } = crud('products', product, Products);
