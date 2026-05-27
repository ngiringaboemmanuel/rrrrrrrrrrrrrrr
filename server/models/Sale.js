const mongoose = require('mongoose');

const SaleItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productCode: String,
  productName: String,
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true }
});

const SaleSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  salesDate: { type: Date, required: true, index: true },
  paymentMethod: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  items: [SaleItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('Sale', SaleSchema);
