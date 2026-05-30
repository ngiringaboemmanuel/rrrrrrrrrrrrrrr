const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Product = require('../models/Product');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

router.get('/', async (req, res) => {
  const list = await Sale.find().populate('customer').sort({ salesDate: -1 });
  res.json(list);
});

router.post('/', async (req, res) => {
  try {
    const { items = [], customer, invoiceNumber, salesDate, paymentMethod } = req.body;
    const totalAmount = items.reduce((s, it) => s + (it.quantity * it.unitPrice), 0);
    const sale = new Sale({ invoiceNumber, salesDate, paymentMethod, totalAmount, customer, items });
    await sale.save();

    // optional: decrement stockQuantity
    for (const it of items) {
      if (it.product) {
        await Product.findByIdAndUpdate(it.product, { $inc: { stockQuantity: -Math.abs(it.quantity) } });
      }
    }

    res.status(201).json(sale);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const s = await Sale.findById(req.params.id).populate('items.product');
  if (!s) return res.status(404).json({ error: 'Not found' });
  res.json(s);
});

router.put('/:id', async (req, res) => {
  try {
    const { items = [], customer, invoiceNumber, salesDate, paymentMethod } = req.body;
    const totalAmount = items.reduce((s, it) => s + (it.quantity * it.unitPrice), 0);
    const sale = await Sale.findByIdAndUpdate(req.params.id, { invoiceNumber, salesDate, paymentMethod, totalAmount, customer, items }, { new: true });
    res.json(sale);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  await Sale.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

module.exports = router;
