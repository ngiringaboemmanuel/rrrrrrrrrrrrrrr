const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  customerNumber: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  telephone: { type: String },
  address: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);
