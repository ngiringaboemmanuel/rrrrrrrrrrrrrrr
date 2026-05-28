const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  productCode: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  unitPrice: { type: Number, required: true },
  stockQuantity: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
