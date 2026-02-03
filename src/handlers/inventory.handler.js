import * as service from '../services/inventory.service.js';

export const create = async (req, res) =>
  res.status(201).json(await service.create(req.body));

export const getStock = async (req, res) =>
  res.json(await service.getStock(req.params.productId));

export const decrease = async (req, res) => {
  try {
    const result = await service.decreaseStock(
      req.params.productId,
      req.body?.quantity
    );
    return res.json(result);
  } catch (err) {
    const msg = err.message || 'Stock update failed';
    const status = msg.includes('not found') ? 404 : msg.includes('Insufficient') || msg.includes('Invalid') ? 400 : 500;
    return res.status(status).json({ message: msg });
  }
};

export const increase = async (req, res) =>
  res.json(await service.increaseStock(
    req.params.productId,
    req.body.quantity
  ));

export const lowStock = async (_, res) =>
  res.json(await service.lowStockItems());
