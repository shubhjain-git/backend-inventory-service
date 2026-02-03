import Inventory from '../models/inventory.model.js';

export const create = (data) => Inventory.create(data);

export const findByProductId = (productId) =>
  Inventory.findOne({ productId });

export const decrease = async (productId, qty) => {
  const item = await Inventory.findOne({ productId });
  if (!item) throw new Error('Product not found in inventory. Seed inventory with productId: ' + productId);
  const requested = Number(qty) || 0;
  if (requested <= 0) throw new Error('Invalid quantity');
  if (item.stock < requested) throw new Error('Insufficient stock for ' + (item.productName || productId) + '. Available: ' + item.stock + ', requested: ' + requested);
  item.stock -= requested;
  return item.save();
};

export const increase = async (productId, qty) => {
  const item = await Inventory.findOne({ productId });
  item.stock += qty;
  return item.save();
};

export const findLowStock = (limit) =>
  Inventory.find({ stock: { $lt: limit } });
