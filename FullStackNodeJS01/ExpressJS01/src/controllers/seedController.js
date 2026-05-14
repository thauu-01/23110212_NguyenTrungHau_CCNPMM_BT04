const Product = require("../models/product");

const seedProducts = [
  {
    name: "Nike Air Force 1",
    description: "Classic white basketball shoe with iconic swoosh design. Perfect for daily wear and streetwear.",
    price: 120,
    salePrice: 95,
    category: "Casual",
    brand: "Nike",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&crop=top"
    ],
    stock: 50,
    sold: 150,
    rating: 5,
    isNew: true,
    isBestSeller: true,
    isPromotion: true,
    tags: ["casual", "white", "iconic"]
  },
  {
    name: "Nike Air Max 90",
    description: "Legendary running shoe with visible Air cushioning. Comfortable and stylish for all-day wear.",
    price: 140,
    salePrice: 110,
    category: "Running",
    brand: "Nike",
    images: [
      "https://images.unsplash.com/photo-1505089145705-16d12b88a3b5?w=500",
      "https://images.unsplash.com/photo-1505089145705-16d12b88a3b5?w=500&crop=left"
    ],
    stock: 35,
    sold: 200,
    rating: 5,
    isNew: false,
    isBestSeller: true,
    isPromotion: false,
    tags: ["running", "air", "comfortable"]
  },
  {
    name: "Nike Basketball Pro",
    description: "High-performance basketball shoes with ankle support. Designed for intense court action.",
    price: 150,
    salePrice: 120,
    category: "Basketball",
    brand: "Nike",
    images: [
      "https://images.unsplash.com/photo-1460353581641-a1f3d2eda9f8?w=500",
      "https://images.unsplash.com/photo-1460353581641-a1f3d2eda9f8?w=500&crop=right"
    ],
    stock: 25,
    sold: 80,
    rating: 5,
    isNew: true,
    isBestSeller: false,
    isPromotion: false,
    tags: ["basketball", "sports", "high-performance"]
  },
  {
    name: "Adidas Stan Smith",
    description: "Timeless tennis shoe turned iconic fashion statement. Ultra-clean white leather design.",
    price: 100,
    salePrice: 75,
    category: "Casual",
    brand: "Adidas",
    images: [
      "https://images.unsplash.com/photo-1549298881-4da57e30eea0?w=500",
      "https://images.unsplash.com/photo-1549298881-4da57e30eea0?w=500&crop=bottom"
    ],
    stock: 60,
    sold: 250,
    rating: 5,
    isNew: false,
    isBestSeller: true,
    isPromotion: true,
    tags: ["casual", "classic", "white"]
  },
  {
    name: "Adidas Ultra Boost",
    description: "Supreme comfort running shoe with responsive cushioning. Perfect for long-distance running.",
    price: 180,
    salePrice: 145,
    category: "Running",
    brand: "Adidas",
    images: [
      "https://images.unsplash.com/photo-1623797546946-02ac11ba76fb?w=500",
      "https://images.unsplash.com/photo-1623797546946-02ac11ba76fb?w=500&crop=top"
    ],
    stock: 40,
    sold: 120,
    rating: 5,
    isNew: true,
    isBestSeller: true,
    isPromotion: false,
    tags: ["running", "boost", "comfortable"]
  },
  {
    name: "Adidas Soccer Predator",
    description: "Professional soccer shoe with enhanced ball control. Used by professional athletes worldwide.",
    price: 160,
    salePrice: 130,
    category: "Soccer",
    brand: "Adidas",
    images: [
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500",
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&crop=left"
    ],
    stock: 30,
    sold: 95,
    rating: 5,
    isNew: false,
    isBestSeller: false,
    isPromotion: false,
    tags: ["soccer", "professional", "sport"]
  },
  {
    name: "Nike Revolution 6",
    description: "Budget-friendly running shoe with basic comfort. Great entry-level option for runners.",
    price: 65,
    salePrice: 50,
    category: "Running",
    brand: "Nike",
    images: [
      "https://images.unsplash.com/photo-1542262881-7c3e8f0a1d8e?w=500",
      "https://images.unsplash.com/photo-1542262881-7c3e8f0a1d8e?w=500&crop=right"
    ],
    stock: 100,
    sold: 400,
    rating: 4,
    isNew: false,
    isBestSeller: true,
    isPromotion: true,
    tags: ["running", "budget", "beginner"]
  },
  {
    name: "Adidas NMD R1",
    description: "Modern lifestyle shoe combining comfort and style. Perfect for casual everyday wear.",
    price: 130,
    salePrice: 99,
    category: "Casual",
    brand: "Adidas",
    images: [
      "https://images.unsplash.com/photo-1463100156516-f4ee669c8a8d?w=500",
      "https://images.unsplash.com/photo-1463100156516-f4ee669c8a8d?w=500&crop=bottom"
    ],
    stock: 45,
    sold: 180,
    rating: 4,
    isNew: true,
    isBestSeller: false,
    isPromotion: true,
    tags: ["casual", "modern", "lifestyle"]
  }
];

const createSeedData = async (req, res) => {
  try {
    // Clear existing products
    await Product.deleteMany({});

    // Insert new products
    const result = await Product.insertMany(seedProducts);

    return res.status(200).json({
      EC: 0,
      EM: "Seed data created successfully",
      DT: result
    });
  } catch (error) {
    return res.status(500).json({
      EC: 1,
      EM: error.message,
      DT: null
    });
  }
};

module.exports = { createSeedData };
