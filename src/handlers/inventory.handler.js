import * as service from '../services/inventory.service.js';

export const create = async (req, res) =>
  res.status(201).json(await service.create(req.body));

export const getStock = async (req, res) =>
  res.json(await service.getStock(req.params.productId));

export const decrease = async (req, res) =>
  res.json(await service.decreaseStock(
    req.params.productId,
    req.body.quantity
  ));

export const increase = async (req, res) =>
  res.json(await service.increaseStock(
    req.params.productId,
    req.body.quantity
  ));

export const lowStock = async (_, res) =>
  res.json(await service.lowStockItems());
