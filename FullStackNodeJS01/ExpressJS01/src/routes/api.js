const express = require('express');
const { createUser, handleLogin, getUser, getAccount } = require('../controllers/userController');
const { 
  getAllProducts, 
  getProductById, 
  searchAndFilterProducts, 
  getProductsByCategory,
  getNewProducts,
  getBestSellerProducts,
  getPromotionProducts
} = require('../controllers/productController');
const { createSeedData } = require('../controllers/seedController');
const auth = require('../middleware/auth');
const delay = require('../middleware/delay');

const routerAPI = express.Router();

// Auth routes (protected)
routerAPI.all("*", auth);
routerAPI.get("/", (req, res) => { return res.status(200).json("Hello world api") });
routerAPI.post("/register", createUser);
routerAPI.post("/login", handleLogin);
routerAPI.get("/user", getUser);
routerAPI.get("/account", delay, getAccount);

// Seed route (for development)
routerAPI.post("/seed", createSeedData);

// Product routes (public - auth not required, but middleware still runs)
routerAPI.get("/products", getAllProducts);
routerAPI.get("/products/search", searchAndFilterProducts);
routerAPI.get("/products/category/:category", getProductsByCategory);
routerAPI.get("/products/new", getNewProducts);
routerAPI.get("/products/best-seller", getBestSellerProducts);
routerAPI.get("/products/promotion", getPromotionProducts);
routerAPI.get("/products/:id", getProductById);

module.exports = routerAPI;