import Decimal from 'decimal.js';
export const lineTotal = (q: number, p: number) => new Decimal(q).times(p);
export const orderTotal = (items: { qty: number; price: number }[], delivery = 0) =>
  items.reduce((a, i) => a.plus(lineTotal(i.qty, i.price)), new Decimal(delivery)).toFixed(2);
