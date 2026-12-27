const API_URL = "https://shopeasyy-backend.onrender.com";

let products = [];
let cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shopEaseWishlist")) || [];
let recentlyViewed =JSON.parse(localStorage.getItem("shopEaseRecentlyViewed")) || [];


let selectedCategory = "All";
let selectedSort = "";
let authMode = "login";

// ===============================
// LOAD PRODUCTS
// ===============================

async function loadProducts() {
    const productList = document.getElementById("productList");

    productList.innerHTML = "<p>Loading products...</p>";

    try {
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid product data received");
        }

        products = data;

        displayProducts();
        displayWishlist();
        displayRecentlyViewed();

    } catch (error) {
        console.error("Product Error:", error);

        productList.innerHTML =
            "<p>Unable to load products. Please refresh the page.</p>";
    }
}

// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts() {
    const productList = document.getElementById("productList");
    const productCount = document.getElementById("productCount");

    const searchText =
        document.getElementById("searchInput").value.toLowerCase().trim();

    let filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            String(product.category || "").toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            String(product.category || "").toLowerCase() ===
            selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    // Sorting

    if (selectedSort === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    else if (selectedSort === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    else if (selectedSort === "rating") {
        filteredProducts.sort(
            (a, b) => (b.rating || 0) - (a.rating || 0)
        );
    }

    else if (selectedSort === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    productList.innerHTML = "";

    productCount.textContent =
        `${filteredProducts.length} Products`;

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found!</p>";
        return;
    }

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img class="product-image"
                 src="${product.image}"
                 alt="${product.name}">

            <h3 class="product-name">${product.name}</h3>

            <p>${product.category || ""}</p>

            <p class="price">₹${product.price}</p>

            <div class="product-rating">
                ⭐ ${product.rating || 0}
                (${product.reviews || 0} reviews)
            </div>

            <button class="add-btn ${cart.some(item => Number(item.id) === Number(product.id)) ? 'active' : ''}">
        Add to Cart
        </button>

            <button class="wishlist-btn ${wishlist.some(item => Number(item) === Number(product.id)) ? 'active' : ''}">
             &#9829; Wishlist
            </button>

            
        `;

        card.querySelector(".add-btn").addEventListener("click", (event) => {
    addToCart(product.id);
    event.currentTarget.classList.add("active");
});

        card.querySelector(".wishlist-btn").addEventListener("click", (event) => {
    addToWishlist(product.id);

    if (wishlist.some(item => Number(item) === Number(product.id))) {
        event.currentTarget.classList.add("active");
    }
});


    card.querySelector(".product-image").addEventListener("click", () => {
    addRecentlyViewed(product.id);
    showProductDetails(product.id);
        });

card.querySelector(".product-name").addEventListener("click", () => {
    addRecentlyViewed(product.id);
    showProductDetails(product.id);
    });
    productList.appendChild(card);
    });
}
// ===============================
// RECENTLY VIEWED PRODUCTS
// ===============================

function addRecentlyViewed(id) {

    recentlyViewed = recentlyViewed.filter(
        item => Number(item) !== Number(id)
    );

    recentlyViewed.unshift(id);

    recentlyViewed = recentlyViewed.slice(0, 6);

    localStorage.setItem(
        "shopEaseRecentlyViewed",
        JSON.stringify(recentlyViewed)
    );

    displayRecentlyViewed();
}

function displayRecentlyViewed() {

    const recentProducts = document.getElementById("recentProducts");

    recentProducts.innerHTML = "";

    recentlyViewed.forEach(id => {

        const product = products.find(
            item => Number(item.id) === Number(id)
        );

        if (!product) return;

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img class="product-image"
                 src="${product.image}"
                 alt="${product.name}">

            <h3 class="product-name">${product.name}</h3>

            <p class="price">₹${product.price}</p>
        `;

        card.querySelector(".product-image").addEventListener("click", () => {
            addRecentlyViewed(product.id);
            showProductDetails(product.id);
        });

        card.querySelector(".product-name").addEventListener("click", () => {
            addRecentlyViewed(product.id);
            showProductDetails(product.id);
        });

        recentProducts.appendChild(card);
    });
}
// ===============================
// SEARCH
// ===============================

document.getElementById("searchInput").addEventListener("input", () => {
    displayProducts();
});

document.getElementById("searchBtn").addEventListener("click", () => {
    displayProducts();
});

// ===============================
// CATEGORY FILTER
// ===============================

document.querySelectorAll("nav .category").forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        document.querySelectorAll("nav .category").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();
    });
});

// ===============================
// SORT PRODUCTS
// ===============================

document.getElementById("sortProducts").addEventListener("change", event => {

    selectedSort = event.target.value;

    displayProducts();
});

// ===============================
// ADD TO CART
// ===============================

function addToCart(id) {

    const product = products.find(item => Number(item.id) === Number(id));

    if (!product) return;

    const existingItem = cart.find(
        item => Number(item.id) === Number(id)
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCart();
    displayProducts();

    alert("Product added to cart!");
}

// ===============================
// UPDATE CART
// ===============================

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <h3>${item.name}</h3>

            <p>Price: ₹${item.price}</p>

            <div class="quantity-controls">
                <button class="decrease-btn">-</button>

                <span>${item.quantity}</span>

                <button class="increase-btn">+</button>
            </div>

            <p>Subtotal: ₹${item.price * item.quantity}</p>

            <button class="remove-btn">Remove</button>
        `;

        div.querySelector(".increase-btn").addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        div.querySelector(".decrease-btn").addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        div.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItems.appendChild(div);
    });

    cartCount.textContent = count;

    cartTotal.textContent = `Total: ₹${total}`;

    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}

// ===============================
// CHANGE QUANTITY
// ===============================

function changeQuantity(id, amount) {

    const item = cart.find(
        product => Number(product.id) === Number(id)
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(
            product => Number(product.id) !== Number(id)
        );
    }

    updateCart();
}

// ===============================
// REMOVE FROM CART
// ===============================

function removeFromCart(id) {

    cart = cart.filter(
        item => Number(item.id) !== Number(id)
    );

    updateCart();
}

// ===============================
// CLEAR CART
// ===============================

document.getElementById("clearCartBtn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    cart = [];

    updateCart();
});

// OPEN CART

document.getElementById("cartButton").addEventListener("click", () => {

    document.getElementById("cartSection").style.display = "block";
});

// CLOSE CART

document.getElementById("closeCart").addEventListener("click", () => {

    document.getElementById("cartSection").style.display = "none";
});

// ===============================
// WISHLIST
// ===============================

function addToWishlist(id) {

    const alreadyAdded = wishlist.some(
        item => Number(item) === Number(id)
    );

    if (alreadyAdded) {
        alert("Already added to wishlist!");
        return;
    }

    wishlist.push(id);

    localStorage.setItem(
        "shopEaseWishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();

    alert("Added to wishlist!");
}

// DISPLAY WISHLIST

function displayWishlist() {

    const wishlistItems = document.getElementById("wishlistItems");
    const wishlistCount = document.getElementById("wishlistCount");

    wishlistItems.innerHTML = "";

    wishlistCount.textContent = wishlist.length;

    wishlist.forEach(id => {

        const product = products.find(
            item => Number(item.id) === Number(id)
        );

        if (!product) return;

        const div = document.createElement("div");

        div.className = "product-card";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>
            <button class="add-btn ${cart.some(item => Number(item.id) === Number(product.id)) ? 'active' : ''}">
              Add to Cart
            </button>
            <button class="wishlist-remove-btn">Remove</button>
        `;

        div.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(product.id);
        });

        div.querySelector(".wishlist-remove-btn").addEventListener("click", () => {

            wishlist = wishlist.filter(
                item => Number(item) !== Number(id)
            );

            localStorage.setItem(
                "shopEaseWishlist",
                JSON.stringify(wishlist)
            );

            displayWishlist();
        });

        wishlistItems.appendChild(div);
    });
}

// OPEN WISHLIST

document.getElementById("wishlistButton").addEventListener("click", () => {

    document.getElementById("wishlistSection").style.display = "block";

    displayWishlist();
});

// CLOSE WISHLIST

document.getElementById("closeWishlist").addEventListener("click", () => {

    document.getElementById("wishlistSection").style.display = "none";
});

// CLEAR WISHLIST

document.getElementById("clearWishlistBtn").addEventListener("click", () => {

    if (wishlist.length === 0) {
        alert("Your wishlist is already empty!");
        return;
    }

    wishlist = [];

    localStorage.setItem(
        "shopEaseWishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
});

// ===============================
// PRODUCT DETAILS
// ===============================

function showProductDetails(id) {

    const product = products.find(
        item => Number(item.id) === Number(id)
    );

    if (!product) return;

    document.getElementById("detailImage").src = product.image;

    document.getElementById("detailName").textContent = product.name;

    document.getElementById("detailCategory").textContent =
        product.category || "";

    document.getElementById("detailPrice").textContent =
        `₹${product.price}`;

    document.getElementById("productDetails").style.display = "flex";

    document.getElementById("detailAddToCart").onclick = () => {
        addToCart(product.id);
    };
}

// CLOSE DETAILS

document.getElementById("closeDetails").addEventListener("click", () => {

    document.getElementById("productDetails").style.display = "none";
});

// ===============================
// LOGIN AND SIGN UP
// ===============================

const authSection = document.getElementById("authSection");
const authForm = document.getElementById("authForm");

function openAuth(mode) {

    authMode = mode;

    const isSignup = mode === "signup";

    document.getElementById("authTitle").textContent =
        isSignup ? "Create Your Account" : "Login to ShopEase";

    document.getElementById("authSubmit").textContent =
        isSignup ? "Sign Up" : "Login";

    document.getElementById("nameField").style.display =
        isSignup ? "block" : "none";

    document.getElementById("confirmPasswordField").style.display =
        isSignup ? "block" : "none";

    document.getElementById("userName").required = isSignup;

    document.getElementById("confirmPassword").required = isSignup;

    document.getElementById("authMessage").textContent = "";

    authSection.style.display = "flex";
}

// OPEN LOGIN

document.getElementById("loginButton").addEventListener("click", () => {
    openAuth("login");
});

// OPEN SIGNUP

document.getElementById("signupButton").addEventListener("click", () => {
    openAuth("signup");
});

// CLOSE AUTH

document.getElementById("closeAuth").addEventListener("click", () => {
    authSection.style.display = "none";
});

// SWITCH LOGIN AND SIGNUP

document.getElementById("switchAuth").addEventListener("click", () => {

    openAuth(authMode === "login" ? "signup" : "login");
});

// SHOW / HIDE PASSWORD

document.getElementById("togglePassword").addEventListener("click", () => {

    const password = document.getElementById("userPassword");

    if (password.type === "password") {

        password.type = "text";

        document.getElementById("togglePassword").textContent =
            "Hide Password";

    } else {

        password.type = "password";

        document.getElementById("togglePassword").textContent =
            "👁 Show Password";
    }
});

// AUTH FORM

authForm.addEventListener("submit", event => {

    event.preventDefault();

    const password = document.getElementById("userPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (authMode === "signup" && password !== confirmPassword) {

        document.getElementById("authMessage").textContent =
            "Passwords do not match!";

        return;
    }

    const message = authMode === "signup"
        ? "Signup demo successful!"
        : "Login demo successful!";

    document.getElementById("authMessage").textContent = message;

    alert(message);

    authForm.reset();

    authSection.style.display = "none";
});

// ===============================
// CHECKOUT / PLACE ORDER
// ===============================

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

        const response = await fetch(`${API_URL}/api/orders`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                items: orderItems
            })
        });

        const responseText = await response.text();

        let data;

        try {
            data = JSON.parse(responseText);
        } catch {
            throw new Error("Invalid response from backend.");
        }

        if (!response.ok) {
            throw new Error(data.message || "Order placement failed.");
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

        console.error("Order Error:", error);
    }
});

// ===============================
// MY ORDERS
// ===============================

// OPEN MY ACCOUNT

document.getElementById("accountButton").addEventListener("click", () => {

    document.getElementById("accountSection").style.display = "block";

    loadOrders();
    displayRecentlyViewed();
});

// CLOSE MY ACCOUNT

document.getElementById("closeAccount").addEventListener("click", () => {

    document.getElementById("accountSection").style.display = "none";
});

// MY ACCOUNT ACCORDION

const ordersHeading = document.getElementById("ordersHeading");
const recentHeading = document.getElementById("recentHeading");

const ordersList = document.getElementById("ordersList");
const recentProducts = document.getElementById("recentProducts");

// Initially keep both sections closed
ordersList.style.display = "none";
recentProducts.style.display = "none";

// OPEN MY ORDERS
ordersHeading.addEventListener("click", () => {

    const isOpen = ordersList.style.display === "block";

    ordersList.style.display = isOpen ? "none" : "block";
    recentProducts.style.display = "none";

});

// OPEN RECENTLY VIEWED
recentHeading.addEventListener("click", () => {

    const isOpen = recentProducts.style.display === "grid";

    recentProducts.style.display = isOpen ? "none" : "grid";
    ordersList.style.display = "none";

});

// ===============================
// LOAD ORDERS
// ===============================

async function loadOrders() {

    const ordersList = document.getElementById("ordersList");

    ordersList.innerHTML = "<p>Loading orders...</p>";

    try {

        const response = await fetch(`${API_URL}/api/orders`);

        if (!response.ok) {
            throw new Error("Unable to load orders.");
        }

        const orders = await response.json();

        if (!Array.isArray(orders) || orders.length === 0) {

            ordersList.innerHTML = "<p>No orders found!</p>";

            return;
        }

        ordersList.innerHTML = "";

        orders.forEach(order => {

            const orderCard = document.createElement("div");

            orderCard.className = "order-card";

            orderCard.innerHTML = `
                <h3>Order #${order.orderId}</h3>
                <button class="view-order-btn">View Details</button>
        
                <p>
                    <strong>Date:</strong>
                    ${new Date(order.orderDate).toLocaleString()}
                </p>

                <p class="order-status">
                <div class="tracking-section">
                <h4>📦 Track Your Order</h4>

                <div class="tracking-steps">
              ${["Processing", "Shipped", "Out for Delivery", "Delivered"].map((step, index) => {
            const statusSteps = ["Processing", "Shipped", "Out for Delivery", "Delivered"];
            const currentIndex = statusSteps.indexOf(order.status);

            return `
                <div class="tracking-step ${index <= currentIndex ? 'completed' : ''}">
                    <span class="tracking-dot"></span>
                    <p>${step}</p>
                </div>
            `;
                }).join("")}
             </div>
            </div>
                    <strong>Order Status:</strong>
                    <span>${order.status}</span>
                </p>

                <div class="order-products"></div>

                <h4>Total: ₹${order.total}</h4>

                <label>Update Status:</label>

                <select class="status-select">
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                </select>

                <button class="update-status-btn">
                    Update Status
                </button>
            `;

            // ORDER PRODUCTS

            const productsContainer =
                orderCard.querySelector(".order-products");

            order.items.forEach(item => {

                const productRow = document.createElement("p");

                productRow.textContent =
                    `${item.name} × ${item.quantity} — ₹${item.price * item.quantity}`;

                productsContainer.appendChild(productRow);
            });

            // SET CURRENT STATUS

            const statusSelect =
                orderCard.querySelector(".status-select");

            statusSelect.value = order.status;
// VIEW DETAILS

orderCard.querySelector(".view-order-btn").addEventListener("click", async () => {
    try {
        const response = await fetch(
            `${API_URL}/api/orders/${order.orderId}`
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
        

            // UPDATE ORDER STATUS

            orderCard.querySelector(".update-status-btn").addEventListener("click", async () => {

                try {

                    const response = await fetch(
                        `${API_URL}/api/orders/${order.orderId}/status`,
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

                    const responseText = await response.text();

                    let data;

                    try {
                        data = JSON.parse(responseText);
                    } catch {
                        console.error("Backend response:", responseText);

                        throw new Error(
                            `Invalid backend response. HTTP ${response.status}`
                        );
                    }

                    if (!response.ok) {
                        throw new Error(data.message || "Status update failed.");
                    }

                    alert(data.message);

                    loadOrders();

                } catch (error) {

                    alert(error.message);

                    console.error("Status Update Error:", error);
                }
            });

            ordersList.appendChild(orderCard);
        });

    } catch (error) {

        ordersList.innerHTML =
            "<p>Unable to load orders. Please try again.</p>";

        console.error("Orders Error:", error);
    }
}

// ===============================
// INITIALIZE WEBSITE
// ===============================

updateCart();

displayWishlist();

loadProducts();