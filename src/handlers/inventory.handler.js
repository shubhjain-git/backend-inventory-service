const service = require('../services/inventory.service');

exports.create = async (req, res) =>
  res.status(201).json(await service.create(req.body));

exports.getStock = async (req, res) =>
  res.json(await service.getStock(req.params.productId));

exports.decrease = async (req, res) =>
  res.json(await service.decreaseStock(
    req.params.productId,
    req.body.quantity
  ));

exports.increase = async (req, res) =>
  res.json(await service.increaseStock(
    req.params.productId,
    req.body.quantity
  ));

exports.lowStock = async (_, res) =>
  res.json(await service.lowStockItems());
