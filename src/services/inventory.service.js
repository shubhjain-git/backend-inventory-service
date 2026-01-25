const repo = require('../repositories/inventory.repo');
const notify = require('./notification.service');

exports.create = (data) => repo.create(data);

exports.getStock = (productId) => repo.findByProductId(productId);

exports.decreaseStock = async (productId, qty) => {
  const item = await repo.decrease(productId, qty);

  if (item.stock < process.env.LOW_STOCK_THRESHOLD) {
    notify.lowStock(item.productName, item.stock);
  }

  return item;
};

exports.increaseStock = (productId, qty) =>
  repo.increase(productId, qty);

exports.lowStockItems = () =>
  repo.findLowStock(process.env.LOW_STOCK_THRESHOLD);
