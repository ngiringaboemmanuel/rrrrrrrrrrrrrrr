const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);

// Helper to build date ranges
function startOfDay(d) {
  const t = new Date(d);
  t.setHours(0,0,0,0);
  return t;
}
function endOfDay(d) {
  const t = new Date(d);
  t.setHours(23,59,59,999);
  return t;
}

router.get('/daily', async (req, res) => {
  const date = req.query.date ? new Date(req.query.date) : new Date();
  const start = startOfDay(date);
  const end = endOfDay(date);
  const data = await Sale.aggregate([
    { $match: { salesDate: { $gte: start, $lte: end } } },
    { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } }
  ]);
  res.json(data[0] || { total: 0, count: 0 });
});

router.get('/weekly', async (req, res) => {
  const date = req.query.date ? new Date(req.query.date) : new Date();
  const day = date.getDay();
  const diff = date.getDate() - day;
  const start = startOfDay(new Date(date.setDate(diff)));
  const end = endOfDay(new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000));
  const data = await Sale.aggregate([
    { $match: { salesDate: { $gte: start, $lte: end } } },
    { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } }
  ]);
  res.json(data[0] || { total: 0, count: 0 });
});

router.get('/monthly', async (req, res) => {
  const date = req.query.date ? new Date(req.query.date) : new Date();
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
  const data = await Sale.aggregate([
    { $match: { salesDate: { $gte: start, $lte: end } } },
    { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } }
  ]);
  res.json(data[0] || { total: 0, count: 0 });
});

module.exports = router;
