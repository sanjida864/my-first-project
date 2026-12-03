import mongoose, { Schema } from 'mongoose';
const mk = (n: string) => () => mongoose.models[n] || mongoose.model(n, new Schema({}, { timestamps: true, strict: false }));
export const Orders = mk('Order'), Transactions = mk('Transaction'), Products = mk('Product'), Customers = mk('Customer');
