import mongoose from 'mongoose';
import Inventory from './models/inventory.model.js';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/inventoryDB";
const PRODUCTS_DB_URI = "mongodb://localhost:27017/productsDB";

// Stock levels for each product (by name)
const stockByName = {
    "Fresh Green Capsicum": 50,
    "Red Capsicum": 30,
    "Organic Tomatoes": 80,
    "Fresh Apples": 40,
};

// Default stock for products not in the list
const DEFAULT_STOCK = 100;

async function seedDB() {
    let productsConn = null;
    try {
        // Connect to inventory database
        await mongoose.connect(MONGO_URI);
        console.log("Connected to Inventory DB");

        // Connect to products database to get actual product IDs
        productsConn = await mongoose.createConnection(PRODUCTS_DB_URI);
        console.log("Connected to Products DB");

        // Get all products from products database
        const Product = productsConn.model('Product', new mongoose.Schema({
            name: String,
            price: Number,
            description: String,
            category: String,
            images: [String],
            stock: Number,
            isActive: Boolean,
        }));

        const products = await Product.find({});
        console.log(`Found ${products.length} products`);

        if (products.length === 0) {
            console.log("No products found. Please seed the products database first.");
            process.exit(1);
        }

        // Create inventory entries for each product
        const inventoryData = products.map(product => ({
            productId: product._id.toString(),
            productName: product.name,
            stock: stockByName[product.name] ?? product.stock ?? DEFAULT_STOCK,
        }));

        // Clear old inventory and insert new
        await Inventory.deleteMany();
        console.log("Old inventory removed");

        await Inventory.insertMany(inventoryData);
        console.log(`Created inventory entries for ${inventoryData.length} products:`);
        inventoryData.forEach(item => {
            console.log(`  - ${item.productName} (${item.productId}): ${item.stock} in stock`);
        });

        console.log("\nInventory seeding completed!");
        process.exit();
    } catch (err) {
        console.error("Error seeding inventory:", err);
        process.exit(1);
    } finally {
        if (productsConn) {
            await productsConn.close();
        }
    }
}

seedDB();
