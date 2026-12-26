let products = [];
let cart = [];
let wishlist = [];
let selectedProduct = null;

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const sortProducts = document.getElementById("sortProducts");

let selectedCategory = "All";

// Load saved cart
try {
    const savedCart = JSON.parse(localStorage.getItem("shopEaseCart"));
    if (Array.isArray(savedCart)) cart = savedCart;
} catch (error) {
    cart = [];
}

// Load saved wishlist
try {
    const savedWishlist = JSON.parse(localStorage.getItem("shopEaseWishlist"));
    if (Array.isArray(savedWishlist)) wishlist = savedWishlist;
} catch (error) {
    wishlist = [];
}

// Load products from backend
async function loadProducts() {
    try {
        const response = await fetch(
            "https://shopeasyy-backend.onrender.com/api/products"
        );

        if (!response.ok) throw new Error("Failed to load products");

        products = await response.json();

        cart = cart.filter(item =>
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );

        wishlist = wishlist.filter(id =>
            products.some(product => product.id === id)
        );

        displayFilteredProducts();
        updateWishlist();
        updateCart();

        console.log("ShopEasyy products loaded successfully!");

    } catch (error) {
        console.error("Backend connection error:", error);
        productList.innerHTML =
            "<p>Unable to load products. Please try again later.</p>";
    }
}

// Filter and sort products
function displayFilteredProducts() {
    const searchValue = searchInput.value.toLowerCase();

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const sortValue = sortProducts.value;

    if (sortValue === "low-high") {
        filtered.sort((a, b) => Number(a.price) - Number(b.price));
    }

    else if (sortValue === "high-low") {
        filtered.sort((a, b) => Number(b.price) - Number(a.price));
    }

    else if (sortValue === "rating") {
        filtered.sort((a, b) =>
            Number(b.rating || 0) - Number(a.rating || 0)
        );
    }

    else if (sortValue === "name") {
        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    displayProducts(filtered);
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
                ⭐ ${product.rating ?? "N/A"} (${product.reviews ?? 0} reviews)
            </p>

            <p class="category-name">${product.category}</p>
            <p class="price">₹${product.price}</p>

            <button class="wishlist-btn ${wishlist.includes(product.id) ? "saved" : ""}">
                ${wishlist.includes(product.id) ? "❤️ Saved" : "♡ Add to Wishlist"}
            </button>

            <button class="add-btn">Add to Cart</button>
        `;

        card.querySelector(".product-image").addEventListener("click", () => {
            showProductDetails(product);
        });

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
    document.getElementById("detailCategory").textContent = product.category;
    document.getElementById("detailPrice").textContent = `₹${product.price}`;

    document.getElementById("productDetails").style.display = "flex";
}

document.getElementById("closeDetails").addEventListener("click", () => {
    document.getElementById("productDetails").style.display = "none";
});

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

        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function removeProduct(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;
    if (cart.length === 0) {
    cartItems.innerHTML = `
        <p class="empty-cart">
            🛒 Your cart is empty!
            <br>
            Start shopping and add your favourite products.
        </p>
    `;

    document.getElementById("cartCount").textContent = 0;
    document.getElementById("cartTotal").textContent = "Total: ₹0";

    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
    return;
}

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

        div.querySelector(".minus-btn").addEventListener("click", () => changeQuantity(item.id, -1));
        div.querySelector(".plus-btn").addEventListener("click", () => changeQuantity(item.id, 1));
        div.querySelector(".remove-btn").addEventListener("click", () => removeProduct(item.id));

        cartItems.appendChild(div);
    });

    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent = `Total: ₹${total}`;

    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}
// Clear Cart
document.getElementById("clearCartBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    cart = [];
    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
    updateCart();
});

// Search products
function searchProducts() {
    displayFilteredProducts();
}

searchInput.addEventListener("input", searchProducts);

document.getElementById("searchBtn").addEventListener("click", searchProducts);

// Sorting
sortProducts.addEventListener("change", displayFilteredProducts);

// Category filter
document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        const active = document.querySelector(".category.active");

        if (active) active.classList.remove("active");

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        displayFilteredProducts();
    });
});

// Open and close cart
document.getElementById("cartButton").addEventListener("click", () => {
    document.getElementById("cartSection").style.display = "block";
});

document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartSection").style.display = "none";
});
// My Orders
document.getElementById("ordersButton").addEventListener("click", () => {
    document.getElementById("ordersSection").style.display = "block";
    loadOrders();
});

document.getElementById("closeOrders").addEventListener("click", () => {
    document.getElementById("ordersSection").style.display = "none";
});

// Load orders from backend
async function loadOrders() {
    const ordersList = document.getElementById("ordersList");

    ordersList.innerHTML = "<p>Loading orders...</p>";

    try {
        const response = await fetch(
            "https://shopeasyy-backend.onrender.com/api/orders"
        );

        if (!response.ok) {
            throw new Error("Failed to load orders.");
        }

        const orders = await response.json();

        if (orders.length === 0) {
            ordersList.innerHTML = "<p>You have no orders yet!</p>";
            return;
        }

        ordersList.innerHTML = "";

        orders.forEach(order => {
            const orderCard = document.createElement("div");
            orderCard.className = "order-card";

            const orderDate = new Date(order.orderDate).toLocaleString();

           orderCard.innerHTML = `
    <h3>Order #${order.orderId}</h3>

    <button class="view-order-btn" data-id="${order.orderId}">
        View Details
    </button>

    <p><strong>Date:</strong> ${orderDate}</p>

    <p class="order-status">
        <strong>Order Status:</strong>
        <span>${order.status}</span>
    </p>

    <div class="order-products"></div>

    <h4>Total: ₹${order.total}</h4>

    <label>Update Status:</label>
    <select class="status-select">
        <option value="Processing">Processing</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
    </select>

    <button class="update-status-btn">
        Update Status
    </button>
`;
// View individual order details
const viewButton = orderCard.querySelector(".view-order-btn");

viewButton.addEventListener("click", async () => {
    try {
        const response = await fetch(
            `https://shopeasyy-backend.onrender.com/api/orders/${order.orderId}`
        );

        if (!response.ok) {
            throw new Error("Order details not found.");
        }

        const data = await response.json();

        const details = data.items.map(item =>
            `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`
        ).join("\n");

        alert(
            `Order #${data.orderId}\n\n` +
            `Products:\n${details}\n\n` +
            `Total: ₹${data.total}\n` +
            `Status: ${data.status}\n` +
            `Date: ${new Date(data.orderDate).toLocaleString()}`
        );

         } catch (error) {
        alert(error.message);
         }
        });
            const productsContainer =
                orderCard.querySelector(".order-products");
                // Update Order Status
const statusSelect = orderCard.querySelector(".status-select");
const updateStatusBtn = orderCard.querySelector(".update-status-btn");

// Show current status
statusSelect.value = order.status;

updateStatusBtn.addEventListener("click", async () => {
    try {
        const response = await fetch(
            `https://shopeasyy-backend.onrender.com/api/orders/${order.orderId}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: statusSelect.value
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Status update failed.");
        }

        alert("Order status updated successfully!");

        loadOrders();

    } catch (error) {
        alert(error.message);
    }
});

            order.items.forEach(item => {
                const productRow = document.createElement("p");

                productRow.textContent =
                    `${item.name} × ${item.quantity} — ₹${item.price * item.quantity}`;

                productsContainer.appendChild(productRow);
            });

            ordersList.appendChild(orderCard);
        });

    } catch (error) {
        ordersList.innerHTML =
            "<p>Unable to load orders. Please try again.</p>";

        console.error(error);
    }
}

// Wishlist
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    localStorage.setItem("shopEaseWishlist", JSON.stringify(wishlist));

    updateWishlist();
    displayFilteredProducts();
}

function updateWishlist() {
    document.getElementById("wishlistCount").textContent = wishlist.length;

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
document.getElementById("clearWishlistBtn").addEventListener("click", () => {
    if (wishlist.length === 0) {
        alert("Your wishlist is already empty!");
        return;
    }

    wishlist = [];
    localStorage.setItem("shopEaseWishlist", JSON.stringify(wishlist));
    updateWishlist();
});

document.getElementById("wishlistButton").addEventListener("click", () => {
    document.getElementById("wishlistSection").style.display = "block";
    updateWishlist();
});

document.getElementById("closeWishlist").addEventListener("click", () => {
    document.getElementById("wishlistSection").style.display = "none";
});

// Place Order
document.getElementById("checkoutBtn").addEventListener("click", async () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderItems = cart.map(item => ({
        id: item.id,
        quantity: item.quantity
    }));

    try {
        const response = await fetch(
            "https://shopeasyy-backend.onrender.com/api/orders",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    items: orderItems
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Order failed.");
        }

        alert(
            "Order placed successfully!\n" +
            "Order ID: " + data.order.orderId +
            "\nTotal: ₹" + data.order.total +
            "\nStatus: " + data.order.status
        );

        cart = [];
        updateCart();

        document.getElementById("cartSection").style.display = "none";

    } catch (error) {
        alert("Unable to place order: " + error.message);
        console.error(error);
    }
});

// Login and Signup demo
let isSignup = false;

const authSection = document.getElementById("authSection");
const authForm = document.getElementById("authForm");
const togglePassword = document.getElementById("togglePassword");
const userPassword = document.getElementById("userPassword");

togglePassword.addEventListener("click", () => {
    if (userPassword.type === "password") {
        userPassword.type = "text";
       togglePassword.textContent = "🙈 Hide Password";
    } else {
        userPassword.type = "password";
        togglePassword.textContent = "👁 Show Password";
    }
});

function openAuth(signup) {
    isSignup = signup;

    authSection.style.display = "flex";

    document.getElementById("authTitle").textContent =
        signup ? "Create Account" : "Login to ShopEasy";

    document.getElementById("authSubmit").textContent =
        signup ? "Sign Up" : "Login";

    document.getElementById("nameField").style.display =
        signup ? "block" : "none";

    document.getElementById("confirmPasswordField").required = signup;

    document.getElementById("userName").required = signup;

    document.getElementById("switchAuth").innerHTML =
        signup
        ? 'Already have an account? <span>Login</span>'
        : 'Don\'t have an account? <span>Sign Up</span>';

    document.getElementById("authMessage").textContent = "";
    authForm.reset();
}

document.getElementById("loginButton").addEventListener("click", () => openAuth(false));
document.getElementById("signupButton").addEventListener("click", () => openAuth(true));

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
    const confirmPassword = document.getElementById("confirmPassword").value;
    const name = document.getElementById("userName").value.trim();

    const message = document.getElementById("authMessage");

    if (isSignup) {
        if (!name) {
            message.textContent = "Please enter your name.";
            return;
        }
        if (password != confirmPassword) {
            message.textContent = "Passwords do not match!";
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