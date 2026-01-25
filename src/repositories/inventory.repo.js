const Inventory = require('../models/inventory.model');

exports.create = (data) => Inventory.create(data);

exports.findByProductId = (productId) =>
  Inventory.findOne({ productId });

exports.decrease = async (productId, qty) => {
  const item = await Inventory.findOne({ productId });
  if (!item || item.stock < qty) throw Error('Stock error');
  item.stock -= qty;
  return item.save();
};

exports.increase = async (productId, qty) => {
  const item = await Inventory.findOne({ productId });
  item.stock += qty;
  return item.save();
};

exports.findLowStock = (limit) =>
  Inventory.find({ stock: { $lt: limit } });
