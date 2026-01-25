require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const routes = require('./routes/inventory.routes');

const app = express();
app.use(express.json());

connectDB();
app.use('/inventory', routes);

app.get('/health', (_, res) => res.send('Inventory UP'));

app.listen(process.env.PORT, () =>
  console.log(`Inventory running on ${process.env.PORT}`)
);
