const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Customer = require('./models/Customer');
const Product = require('./models/Product');
const Sale = require('./models/Sale');

dotenv.config();

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/salesdb';

async function seed() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  await Promise.all([
    Customer.deleteMany({}),
    Product.deleteMany({}),
    Sale.deleteMany({}),
  ]);

  const customers = await Customer.create([
    {
      customerNumber: 'CUST-001',
      firstName: 'Amelia',
      lastName: 'Muriuki',
      telephone: '+254700111222',
      address: 'Nairobi, Kenya'
    },
    {
      customerNumber: 'CUST-002',
      firstName: 'David',
      lastName: 'Ngugi',
      telephone: '+254700333444',
      address: 'Mombasa, Kenya'
    }
  ]);

  const products = await Product.create([
    {
      productCode: 'PRD-100',
      productName: 'Premium Laptop',
      unitPrice: 145000,
      stockQuantity: 12
    },
    {
      productCode: 'PRD-200',
      productName: 'Wireless Mouse',
      unitPrice: 2500,
      stockQuantity: 75
    },
    {
      productCode: 'PRD-300',
      productName: 'Office Chair',
      unitPrice: 18500,
      stockQuantity: 20
    }
  ]);

  const sales = [
    {
      invoiceNumber: 'INV-0001',
      salesDate: new Date(),
      paymentMethod: 'Card',
      totalAmount: 0,
      customer: customers[0]._id,
      items: [
        {
          product: products[0]._id,
          productCode: products[0].productCode,
          productName: products[0].productName,
          quantity: 1,
          unitPrice: products[0].unitPrice
        },
        {
          product: products[1]._id,
          productCode: products[1].productCode,
          productName: products[1].productName,
          quantity: 2,
          unitPrice: products[1].unitPrice
        }
      ]
    },
    {
      invoiceNumber: 'INV-0002',
      salesDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      paymentMethod: 'Cash',
      totalAmount: 0,
      customer: customers[1]._id,
      items: [
        {
          product: products[2]._id,
          productCode: products[2].productCode,
          productName: products[2].productName,
          quantity: 1,
          unitPrice: products[2].unitPrice
        }
      ]
    }
  ];

  for (const saleData of sales) {
    saleData.totalAmount = saleData.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  }

  await Sale.create(sales);

  console.log('Seed data inserted successfully');
  await mongoose.disconnect();
}

seed().catch(error => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
