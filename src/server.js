import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import connectDB from './config/db.js';
import routes from './routes/inventory.routes.js';

const app = express();
app.use(express.json());

connectDB();
app.use('/inventory', routes);

app.get('/health', (_, res) => res.send('Inventory UP'));

app.listen(process.env.PORT, () =>
  console.log(`Inventory running on ${process.env.PORT}`)
);
