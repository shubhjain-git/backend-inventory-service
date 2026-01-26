import * as repo from '../repositories/inventory.repo.js';
import * as notify from './notification.service.js';

export const create = (data) => repo.create(data);

export const getStock = (productId) => repo.findByProductId(productId);

export const decreaseStock = async (productId, qty) => {
  const item = await repo.decrease(productId, qty);

  if (item.stock < process.env.LOW_STOCK_THRESHOLD) {
    notify.lowStock(item.productName, item.stock);
  }

  return item;
};

export const increaseStock = (productId, qty) =>
  repo.increase(productId, qty);

export const lowStockItems = () =>
  repo.findLowStock(process.env.LOW_STOCK_THRESHOLD);
