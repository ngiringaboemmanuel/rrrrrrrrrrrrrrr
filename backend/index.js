const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const customers = require('./routes/customers');
const products = require('./routes/products');
const sales = require('./routes/sales');
const reports = require('./routes/reports');
const auth = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/customers', customers);
app.use('/api/products', products);
app.use('/api/sales', sales);
app.use('/api/reports', reports);
app.use('/api/auth', auth);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/salesdb';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening ${PORT}`));
  })
  .catch(err => console.error(err));
