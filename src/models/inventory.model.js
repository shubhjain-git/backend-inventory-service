import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  productId: { type: String, unique: true },
  productName: String,
  stock: { type: Number, min: 0 }
});

export default mongoose.model('Inventory', schema);
