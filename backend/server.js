const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

let orders =[];
let nextOrderId = 1;

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        rating: 4.5,
        reviews: 120
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        rating:4.2,
        reviews: 100
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        rating: 5,
        reviews: 79
    },
    {
        id: 4,
        name: "Backpack",
        category: "Fashion",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        rating: 4,
        reviews:30
    },
    {
        id: 5,
        name: "Table Lamp",
        category: "Home",
        price: 799,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
        rating: 4.4,
        reviews: 84
    },
    {
        id: 6,
        name: "UnderEye Cream",
        category: "Skincare",
        price: 599,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b",
        rating: 4.7,
        reviews: 456
    },
    {
        id: 7,
        name: "Classic Book",
        category: "Stationary",
        price: 399,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
        rating: 4,
        reviews: 69
    
    },
    {
        id: 8,
        name: "Sunglasses",
        category: "Fashion",
        price: 699,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
        rating: 3.8,
        reviews: 45
    },

    // Your new image links - Products 9 to 16

    {
        id: 9,
        name: "Blush",
        category: "Make-Up",
        price: 199,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQH7xCZa5xEtYC4U_9nOjCwiOd95U0nBoHIT7P04xejmi1CR6Vg9qw9RnaEgR6MWOyhMHc0b4lZ_ueBjR9K7elLGFoscclJeGgK6nLt_ATOfxUleQEg4egKHEWyY_h_yZEEC2Aw-Ng&usqp=CAc",
        rating: 4.9,
        reviews: 387
    },
    {
        id: 10,
        name: "Mascara",
        category: "Make-Up",
        price: 169,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQURyyLwxVlFm4HuFjN0kJQ_Uyw3FEFLyVToynUm5OZqw&s=10",
        rating: 4.9,
        reviews: 768
    },
    {
        id: 11,
        name: "Mirror",
        category: "Home",
        price: 579,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV6Y8PrTfVazHILLCSQUrPpS1P56AuafW94uDZ_BUrkQ&s=10",
        rating: 4.2,
        reviews: 290
    },
    {
        id: 12,
        name: "Moisturizer",
        category: "Skincare",
        price: 395,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh-QC8TtrWamXD93Aq90DjIF_WOXjfhtzS7Zf3iB6wIQ&s=10",
        rating: 4.4,
        reviews: 670
    },
    {
        id: 13,
        name: "Jeans",
        category: "Cloths",
        price: 799,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGfsbhRozY6AQzXkomHUsoDlBRkpK_6A4O-odU4A3jfw&s",
        rating: 4.7,
        reviews: 436
    },
    {
        id: 14,
        name: "Shirts",
        category: "Cloths",
        price: 499,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm2NbFnGlgjTlT7ceJzd0C_EAsIjoStSj8qBHVV3AHIg&s=10",
        rating: 4.9,
        reviews: 509
    },
    {
        id: 15,
        name: "Korean Tops",
        category: "Cloths",
        price: 389,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzKH64Jc8Y-ODj792_-6nGusGSWD7etIAoYWp58kZ09g&s=10",
        rating: 5,
        reviews: 2006
    },
    {
        id: 16,
        name: "One Piece",
        category: "Cloths",
        price: 999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3T6HKz8EKNWiheVoQoxg_FUrpItfiZ4mbW_q4FXHYpw&s=10",
        rating: 5,
        reviews: 3210
    }
];

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to ShopEasyy Backend!"
    });
});

// Get all products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// Get product by ID
app.get("/api/products/:id", (req, res) => {
    const product = products.find(
        item => item.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});
// Place a new order
app.post("/api/orders", (req, res) => {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            message: "Your order must contain at least one product."
        });
    }

    let orderItems = [];
    let total = 0;

    for (const item of items) {
        const product = products.find(
            p => p.id === Number(item.id)
        );

        const quantity = Number(item.quantity);

        if (!product || !Number.isInteger(quantity) ||
            quantity < 1 || quantity > 100) {
            return res.status(400).json({
                message: "Invalid product or quantity."
            });
        }

        orderItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });

        total += product.price * quantity;
    }

    const newOrder = {
        orderId: nextOrderId++,
        items: orderItems,
        total: total,
        status: "Processing",
        orderDate: new Date().toISOString()
    };

    orders.push(newOrder);

    res.status(201).json({
        message: "Order placed successfully!",
        order: newOrder
    });
});

// Get all orders
app.get("/api/orders", (req, res) => {
    res.json(orders);
});

// Get order by ID
app.get("/api/orders/:id", (req, res) => {
    const order = orders.find(
        item => item.orderId === Number(req.params.id)
    );

    if (!order) {
        return res.status(404).json({
            message: "Order not found."
        });
    }

    res.json(order);
});

app.patch("/api/orders/:orderId/status", (req, res) => {
    const orderId = Number(req.params.orderId);
    const { status } = req.body;

    const validStatuses = [
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid order status"
        });
    }

    const order = orders.find(
        item => Number(item.orderId) === orderId
    );

    if (!order) {
        return res.status(404).json({
            message: "Order not found"
        });
    }

    order.status = status;

    res.json({
        message: "Order status updated successfully",
        order
    });
});
// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ShopEasyy backend is working"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`ShopEasyy server running at http://localhost:${PORT}`);
});