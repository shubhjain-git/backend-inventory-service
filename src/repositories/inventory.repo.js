import Inventory from '../models/inventory.model.js';

export const create = (data) => Inventory.create(data);

export const findByProductId = (productId) =>
  Inventory.findOne({ productId });

export const decrease = async (productId, qty) => {
  const item = await Inventory.findOne({ productId });
  if (!item || item.stock < qty) throw Error('Stock error');
  item.stock -= qty;
  return item.save();
};

export const increase = async (productId, qty) => {
  const item = await Inventory.findOne({ productId });
  item.stock += qty;
  return item.save();
};

export const findLowStock = (limit) =>
  Inventory.find({ stock: { $lt: limit } });
