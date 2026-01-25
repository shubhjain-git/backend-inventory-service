const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  productId: { type: String, unique: true },
  productName: String,
  stock: { type: Number, min: 0 }
});

module.exports = mongoose.model('Inventory', schema);
