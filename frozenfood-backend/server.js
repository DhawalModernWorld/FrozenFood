// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// --- Middleware ---
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// --- MongoDB connection ---
mongoose.connect("mongodb://127.0.0.1:27017/frozenfood")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));

// --- Schemas ---
const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    stock: Number,
    description: String,
    image: String
});

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    address: String,
    phone: String
});

const orderSchema = new mongoose.Schema({
    userEmail: String,
    items: [{
        productName: String,
        quantity: Number
    }],
    total: Number,
    status: String
});

// --- Models ---
const Product = mongoose.model("Product", productSchema);
const User = mongoose.model("User", userSchema);
const Order = mongoose.model("Order", orderSchema);

// --- Insert sample products if empty ---
async function insertSampleProducts() {
    const count = await Product.countDocuments();
    if (count === 0) {
        await Product.insertMany([{
                name: "Frozen Pizza",
                category: "Main Course",
                price: 300,
                stock: 40,
                description: "Delicious cheesy pizza ready in minutes",
                image: "https://example.com/frozen-pizza.jpg"
            },
            {
                name: "Frozen Burger",
                category: "Fast Food",
                price: 150,
                stock: 50,
                description: "Juicy beef burger frozen for freshness",
                image: "https://example.com/frozen-burger.jpg"
            },
            {
                name: "Ice Cream Pack",
                category: "Dessert",
                price: 200,
                stock: 60,
                description: "Assorted ice creams in a pack",
                image: "https://example.com/ice-cream.jpg"
            }
        ]);
        console.log("Sample products inserted");
    }
}

insertSampleProducts();

// --- API Routes ---
app.get("/api/products", async(req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
});

app.get("/api/users", async(req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

app.get("/api/orders", async(req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch orders" });
    }
});

// --- Start server ---
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});