import { z } from 'zod';
export const item = z.object({ name: z.string().min(1), qty: z.number().int().positive(), price: z.number().nonnegative(), cost: z.number().nonnegative().default(0) });
export const order = z.object({ customer: z.string().min(1), phone: z.string().optional(), items: z.array(item).min(1), delivery: z.number().nonnegative().default(0),
  channel: z.enum(['Facebook', 'WhatsApp', 'Website', 'Live', 'Marketplace', 'Manual', 'Reseller', 'Voice']).default('Manual'),
  status: z.enum(['new', 'confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled', 'returned', 'refunded']).default('new') });
export const tx = z.object({ item: z.string().min(1), qty: z.number().positive(), unitPrice: z.number().nonnegative(), type: z.enum(['income', 'expense']), category: z.string().default('General'), workspace: z.enum(['personal', 'business']).default('personal') });
export const product = z.object({ name: z.string().min(1), sku: z.string().min(1), price: z.number().nonnegative(), cost: z.number().nonnegative(), stock: z.number().int().nonnegative(), lowStock: z.number().int().default(10) });
export const customer = z.object({ name: z.string().min(1), phone: z.string().min(5), address: z.string().optional(), tags: z.array(z.string()).default([]) });
