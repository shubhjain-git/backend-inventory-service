import mongoose from 'mongoose';
import Inventory from './models/inventory.model.js';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/inventoryDB";

const data = [
    {
        productId: "prod_capsicum_green",
        productName: "Fresh Green Capsicum",
        stock: 50
    },
    {
        productId: "prod_capsicum_red",
        productName: "Red Capsicum",
        stock: 30
    },
    {
        productId: "prod_tomato_organic",
        productName: "Organic Tomatoes",
        stock: 80
    },
    {
        productId: "prod_apple_fresh",
        productName: "Fresh Apples",
        stock: 40
    }
];

async function seedDB() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB Connected for Inventory Service");

        await Inventory.deleteMany();
        console.log("Old inventory removed");

        await Inventory.insertMany(data);
        console.log("Dummy inventory added");

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedDB();
