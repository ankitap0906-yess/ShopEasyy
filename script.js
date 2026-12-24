let products = [];
let cart = [];
let wishlist = [];
let selectedProduct = null;

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");

// Load saved cart
try {
    const savedCart = JSON.parse(localStorage.getItem("shopEaseCart"));
    if (Array.isArray(savedCart)) {
        cart = savedCart;
    }
} catch (error) {
    cart = [];
}

// Load saved wishlist
try {
    const savedWishlist = JSON.parse(
        localStorage.getItem("shopEaseWishlist")
    );
    if (Array.isArray(savedWishlist)) {
        wishlist = savedWishlist;
    }
} catch (error) {
    wishlist = [];
}

// Load products from backend
async function loadProducts() {
    try {
        const response = await fetch(
            "https://shopeasyy-backend.onrender.com/api/products"
        );

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        // Keep only valid saved items
        cart = cart.filter(item =>
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );

        wishlist = wishlist.filter(id =>
            products.some(product => product.id === id)
        );

        displayProducts(products);
        updateWishlist();
        updateCart();

        console.log("ShopEasyy products loaded successfully!");

    } catch (error) {
        console.error("Backend connection error:", error);

        productList.innerHTML =
            "<p>Unable to load products. Please try again later.</p>";
    }
}

// Display products
function displayProducts(items) {
    productList.innerHTML = "";

    document.getElementById("productCount").textContent =
        `${items.length} products`;

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img class="product-image"
                 src="${product.image}"
                 alt="${product.name}">

            <h3 class="product-name">${product.name}</h3>
            <p class="product-rating">
             ⭐ ${product.rating} (${product.reviews} reviews)
            </p>

            <p class="category-name">${product.category}</p>

            <p class="price">₹${product.price}</p>

            <button class="wishlist-btn ${wishlist.includes(product.id) ? "saved" : ""}">
                ${wishlist.includes(product.id) ? "❤️ Saved" : "♡ Add to Wishlist"}
            </button>

            <button class="add-btn">Add to Cart</button>
        `;

        // Open product details by clicking image
        card.querySelector(".product-image").addEventListener("click", () => {
            showProductDetails(product);
        });

        // Open product details by clicking name
        card.querySelector(".product-name").addEventListener("click", () => {
            showProductDetails(product);
        });

        card.querySelector(".wishlist-btn").addEventListener("click", () => {
            toggleWishlist(product.id);
        });

        card.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(product.id);
        });

        productList.appendChild(card);
    });
}

// Product details
function showProductDetails(product) {
    selectedProduct = product;

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailCategory").textContent =
        product.category;
    document.getElementById("detailPrice").textContent =
        `₹${product.price}`;

    document.getElementById("productDetails").style.display = "flex";
}

// Close product details
document.getElementById("closeDetails").addEventListener("click", () => {
    document.getElementById("productDetails").style.display = "none";
});

// Add product to cart from details
document.getElementById("detailAddToCart").addEventListener("click", () => {
    if (selectedProduct) {
        addToCart(selectedProduct.id);
        document.getElementById("productDetails").style.display = "none";
    }
});

// Add to cart
function addToCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        const product = products.find(item => item.id === id);

        if (!product) return;

        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// Remove product from cart
function removeProduct(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Update shopping cart
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price}</p>

                <div class="quantity-controls">
                    <button class="minus-btn">−</button>
                    <span>${item.quantity}</span>
                    <button class="plus-btn">+</button>
                </div>

                <p>Subtotal: ₹${item.price * item.quantity}</p>
            </div>

            <button class="remove-btn">Remove</button>
        `;

        div.querySelector(".minus-btn").addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        div.querySelector(".plus-btn").addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        div.querySelector(".remove-btn").addEventListener("click", () => {
            removeProduct(item.id);
        });

        cartItems.appendChild(div);
    });

    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent = `Total: ₹${total}`;

    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}

// Search products
function searchProducts() {
    const value = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}

searchInput.addEventListener("input", searchProducts);

document.getElementById("searchBtn").addEventListener("click", searchProducts);

// Category filter
document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        const active = document.querySelector(".category.active");

        if (active) {
            active.classList.remove("active");
        }

        button.classList.add("active");

        const category = button.dataset.category;

        const filtered = category === "All"
            ? products
            : products.filter(product =>
                product.category === category
            );

        displayProducts(filtered);
    });
});

// Open cart
document.getElementById("cartButton").addEventListener("click", () => {
    document.getElementById("cartSection").style.display = "block";
});

// Close cart
document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartSection").style.display = "none";
});

// Wishlist functionality
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    localStorage.setItem(
        "shopEaseWishlist",
        JSON.stringify(wishlist)
    );

    updateWishlist();
    searchProducts();
}

// Display wishlist
function updateWishlist() {
    document.getElementById("wishlistCount").textContent =
        wishlist.length;

    const wishlistItems = document.getElementById("wishlistItems");
    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is empty!</p>";
        return;
    }

    wishlist.forEach(id => {
        const product = products.find(item => item.id === id);

        if (!product) return;

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">₹${product.price}</p>

            <button class="add-btn">Add to Cart</button>
            <button class="remove-btn">Remove from Wishlist</button>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(product.id);
        });

        card.querySelector(".remove-btn").addEventListener("click", () => {
            toggleWishlist(product.id);
        });

        wishlistItems.appendChild(card);
    });
}

// Open wishlist
document.getElementById("wishlistButton").addEventListener("click", () => {
    document.getElementById("wishlistSection").style.display = "block";
    updateWishlist();
});

// Close wishlist
document.getElementById("closeWishlist").addEventListener("click", () => {
    document.getElementById("wishlistSection").style.display = "none";
});

// Checkout demo
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your cart is ready! Checkout functionality will be added next.");
    }
});

// Login and Signup demo
let isSignup = false;

const authSection = document.getElementById("authSection");
const authForm = document.getElementById("authForm");

function openAuth(signup) {
    isSignup = signup;

    authSection.style.display = "flex";

    document.getElementById("authTitle").textContent =
        signup ? "Create Account" : "Login to ShopEasy";

    document.getElementById("authSubmit").textContent =
        signup ? "Sign Up" : "Login";

    document.getElementById("nameField").style.display =
        signup ? "block" : "none";

    document.getElementById("userName").required = signup;

    document.getElementById("switchAuth").innerHTML =
        signup
        ? 'Already have an account? <span>Login</span>'
        : 'Don\'t have an account? <span>Sign Up</span>';

    document.getElementById("authMessage").textContent = "";

    authForm.reset();
}

document.getElementById("loginButton").addEventListener("click", () => {
    openAuth(false);
});

document.getElementById("signupButton").addEventListener("click", () => {
    openAuth(true);
});

document.getElementById("closeAuth").addEventListener("click", () => {
    authSection.style.display = "none";
});

document.getElementById("switchAuth").addEventListener("click", () => {
    openAuth(!isSignup);
});

authForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("userEmail").value.trim();
    const password = document.getElementById("userPassword").value;
    const name = document.getElementById("userName").value.trim();

    const message = document.getElementById("authMessage");

    if (isSignup) {
        if (!name) {
            message.textContent = "Please enter your name.";
            return;
        }

        message.textContent =
            "Signup form completed! Backend registration will be added next.";

    } else {
        message.textContent =
            "Login form completed! Backend authentication will be added next.";
    }
});

// Initial loading
updateCart();
updateWishlist();
loadProducts();