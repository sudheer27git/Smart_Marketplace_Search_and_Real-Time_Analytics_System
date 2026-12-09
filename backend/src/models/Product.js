import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true, trim: true, index: 'text' },
  description: { type: String, default: '' },
  category: { type: String, required: true, index: true },
  price_inr: { type: Number, required: true, min: 0, index: true },
  stock: { type: Number, required: true, min: 0 },
  version: { type: Number, default: 1 },
  fingerprint: { type: String, default: '' }
}, { timestamps: true });

productSchema.index({ category: 1, price_inr: 1, stock: 1 });
productSchema.index({ title: 'text', description: 'text' });
export default mongoose.model('Product', productSchema);
