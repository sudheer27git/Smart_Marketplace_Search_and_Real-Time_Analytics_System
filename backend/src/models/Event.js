import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  event_id: { type: String, required: true, unique: true },
  timestamp: { type: Date, required: true, index: true },
  event_type: { type: String, required: true, enum: ['view', 'purchase', 'add_to_cart', 'search'] },
  product_id: { type: String, default: '' },
  anonymous_user_id: { type: String, default: '' }
}, { timestamps: true });
export default mongoose.model('Event', eventSchema);
