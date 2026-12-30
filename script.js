const API_URL = "https://shopeasyy-backend.onrender.com";

let products = [];
let cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shopEaseWishlist")) || [];
let recentlyViewed =JSON.parse(localStorage.getItem("shopEaseRecentlyViewed")) || [];


let selectedCategory = "All";
let selectedSort = "";
let authMode = "login";
// ===============================
// WEBSITE LANGUAGE TRANSLATION
// ===============================

const translations = {
    en: {
        login: "Login",
        signup: "Sign Up",
        search: "Search",
        searchPlaceholder: "Search your favourite products...",
        wishlist: "Wishlist",
        cart: "Cart",
        account: "My Account",
        myWishlist: "❤️ My Wishlist",
        clearWishlist: "🗑 Clear Wishlist",
        all: "All",
        electronics: "Electronics",
        fashion: "Fashion",
        home: "Home",
        skincare: "Skincare",
        stationary: "Stationary",
        makeup: "Make-Up",
        clothes: "Cloths",
        offer: "UP TO 50% OFF",
        welcome: "WELCOME TO SHOPEASEYY",
        heroTitle: "Everything you love, all in one place.",
        heroDescription: "Discover amazing products at amazing prices.",
        shopNow: "Shop Now →",
        exploreProducts: "Explore Products",
        findProducts: "Find your favourite products here.",
        sortProducts: "Sort Products",
        lowHigh: "Price: Low to High",
        highLow: "Price: High to Low",
        highestRating: "Rating: Highest First",
        nameAZ: "Name: A to Z",
        myAccount: "👤 My Account",
        myOrders: "📦 My Orders ⌄",
        recentProducts: "🕒 Recently Viewed Products ⌄",
        shoppingCart: "Your Shopping Cart",
        clearCart: "🗑 Clear Cart",
        total: "Total: ₹0",
        checkout: "Proceed to Checkout",
        loginTitle: "Login to ShopEaseyy",
        fullName: "Full Name",
        emailAddress: "Email Address",
        password: "Password",
        showPassword: "👁 Show Password",
        namePlaceholder: "Enter your name",
        emailPlaceholder: "Enter your email",
        passwordPlaceholder: "Enter your password",
        confirmPassword: "Confirm Password",
        confirmPasswordPlaceholder: "Confirm your password",
        footerDescription: "Your favourite shopping destination.",
        copyright: "© 2026 ShopEaseyy. All rights reserved.",
        reviews: "reviews",
        addToCart: "Add to Cart",
        cartEmpty: "Your cart is empty!",
        remove: "Remove",
        itemPrice: "Price",
        subtotal: "Subtotal",
        alreadyAccount: "Already have an account? Login",
        noAccount: "Don't have an account? Sign Up",
        passwordMismatch: "Passwords do not match!",
        signupSuccess: "Signup demo successful!",
        loginSuccess: "Login demo successful!",

    },

    mr: {
        login: "लॉगिन",
        signup: "साइन अप",
        search: "शोधा",
        searchPlaceholder: "तुमची आवडती उत्पादने शोधा...",
        wishlist: "आवडती यादी",
        cart: "कार्ट",
        account: "माझे खाते",
        myWishlist: "❤️ माझी आवडती यादी",
        clearWishlist: "🗑 आवडती यादी साफ करा",
        all: "सर्व",
        electronics: "इलेक्ट्रॉनिक्स",
        fashion: "फॅशन",
        home: "घर",
        skincare: "त्वचेची काळजी",
        stationary: "स्टेशनरी",
        makeup: "मेकअप",
        clothes: "कपडे",
        offer: "५०% पर्यंत सूट",
        welcome: "SHOPEASEYY मध्ये स्वागत आहे",
        heroTitle: "तुमच्या आवडीच्या सर्व गोष्टी, एकाच ठिकाणी.",
        heroDescription: "आकर्षक किमतीत उत्तम उत्पादने शोधा.",
        shopNow: "आता खरेदी करा →",
        exploreProducts: "उत्पादने पाहा",
        findProducts: "तुमची आवडती उत्पादने येथे शोधा.",
        sortProducts: "उत्पादने क्रमाने लावा",
        lowHigh: "किंमत: कमी ते जास्त",
        highLow: "किंमत: जास्त ते कमी",
        highestRating: "रेटिंग: सर्वाधिक प्रथम",
        nameAZ: "नाव: अ ते ज्ञ",
        myAccount: "👤 माझे खाते",
        myOrders: "📦 माझ्या ऑर्डर्स ⌄",
        recentProducts: "🕒 अलीकडे पाहिलेली उत्पादने ⌄",
        shoppingCart: "तुमची शॉपिंग कार्ट",
        clearCart: "🗑 कार्ट रिकामी करा",
        total: "एकूण: ₹0",
        checkout: "चेकआउट करा",
        loginTitle: "ShopEaseyy मध्ये लॉगिन करा",
        fullName: "पूर्ण नाव",
        emailAddress: "ईमेल पत्ता",
        password: "पासवर्ड",
        showPassword: "👁 पासवर्ड दाखवा",
        namePlaceholder: "तुमचे नाव टाका",
        emailPlaceholder: "तुमचा ईमेल टाका",
        passwordPlaceholder: "तुमचा पासवर्ड टाका",
        confirmPassword: "पासवर्डची पुष्टी करा",
        confirmPasswordPlaceholder: "तुमचा पासवर्ड पुन्हा टाका",
        footerDescription: "तुमच्या आवडीचे खरेदीचे ठिकाण.",
        copyright: "© 2026 ShopEaseyy. सर्व हक्क राखीव.",
        reviews: "रिव्ह्यूज",
        addToCart: "कार्टमध्ये जोडा",
        cartEmpty: "तुमची कार्ट रिकामी आहे!",
        remove: "काढून टाका",
        itemPrice: "किंमत",
        subtotal: "उपएकूण",
        alreadyAccount: "आधीच खाते आहे? लॉगिन करा",
        noAccount: "खाते नाही? साइन अप करा",
        passwordMismatch: "पासवर्ड जुळत नाहीत!",
        signupSuccess: "साइन अप यशस्वी झाले!",
        loginSuccess: "लॉगिन यशस्वी झाले!",
    },

    hi: {
        login: "लॉगिन",
        signup: "साइन अप",
        search: "खोजें",
        searchPlaceholder: "अपने पसंदीदा उत्पाद खोजें...",
        wishlist: "पसंदीदा",
        cart: "कार्ट",
        account: "मेरा खाता",
        myWishlist: "❤️ मेरी पसंदीदा सूची",
        clearWishlist: "🗑 पसंदीदा सूची साफ करें",
        all: "सभी",
        electronics: "इलेक्ट्रॉनिक्स",
        fashion: "फैशन",
        home: "घर",
        skincare: "त्वचा की देखभाल",
        stationary: "स्टेशनरी",
        makeup: "मेकअप",
        clothes: "कपड़े",
        offer: "50% तक की छूट",
        welcome: "SHOPEASEYY में आपका स्वागत है",
        heroTitle: "आपकी पसंद की हर चीज़, एक ही जगह।",
        heroDescription: "शानदार कीमतों पर बेहतरीन उत्पाद खोजें।",
        shopNow: "अभी खरीदें →",
        exploreProducts: "उत्पाद देखें",
        findProducts: "अपने पसंदीदा उत्पाद यहाँ खोजें।",
        sortProducts: "उत्पाद क्रमबद्ध करें",
        lowHigh: "कीमत: कम से अधिक",
        highLow: "कीमत: अधिक से कम",
        highestRating: "रेटिंग: सबसे अधिक पहले",
        nameAZ: "नाम: A से Z",
        myAccount: "👤 मेरा खाता",
        myOrders: "📦 मेरे ऑर्डर ⌄",
        recentProducts: "🕒 हाल ही में देखे गए उत्पाद ⌄",
        shoppingCart: "आपकी शॉपिंग कार्ट",
        clearCart: "🗑 कार्ट खाली करें",
        total: "कुल: ₹0",
        checkout: "चेकआउट करें",
        loginTitle: "ShopEaseyy में लॉगिन करें",
        fullName: "पूरा नाम",
        emailAddress: "ईमेल पता",
        password: "पासवर्ड",
        showPassword: "👁 पासवर्ड दिखाएं",
        namePlaceholder: "अपना नाम दर्ज करें",
        emailPlaceholder: "अपना ईमेल दर्ज करें",
        passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
        confirmPassword: "पासवर्ड की पुष्टि करें",
        confirmPasswordPlaceholder: "अपना पासवर्ड दोबारा दर्ज करें",
        footerDescription: "आपकी पसंदीदा खरीदारी की जगह।",
        copyright: "© 2026 ShopEaseyy. सर्वाधिकार सुरक्षित।",
        reviews: "समीक्षाएँ",
        addToCart: "कार्ट में जोड़ें",
        cartEmpty: "आपकी कार्ट खाली है!",
        remove: "हटाएँ",
        itemPrice: "कीमत",
        subtotal: "उपयोग",
        alreadyAccount: "पहले से खाता है? लॉगिन करें",
        noAccount: "खाता नहीं है? साइन अप करें",
        passwordMismatch: "पासवर्ड मेल नहीं खाते!",
        signupSuccess: "साइन अप सफल हुआ!",
        loginSuccess: "लॉगिन सफल हुआ!",
    },

    te: {
        login: "లాగిన్",
        signup: "సైన్ అప్",
        search: "వెతకండి",
        searchPlaceholder: "మీకు ఇష్టమైన ఉత్పత్తులను వెతకండి...",
        wishlist: "ఇష్టమైనవి",
        cart: "కార్ట్",
        account: "నా ఖాతా",
        myWishlist: "❤️ నా ఇష్టమైన జాబితా",
        clearWishlist: "🗑 ఇష్టమైన జాబితాను తొలగించండి",
        all: "అన్నీ",
        electronics: "ఎలక్ట్రానిక్స్",
        fashion: "ఫ్యాషన్",
        home: "ఇల్లు",
        skincare: "చర్మ సంరక్షణ",
        stationary: "స్టేషనరీ",
        makeup: "మేకప్",
        clothes: "దుస్తులు",
        offer: "50% వరకు తగ్గింపు",
        welcome: "SHOPEASEYY కు స్వాగతం",
        heroTitle: "మీకు నచ్చినవన్నీ ఒకే చోట.",
        heroDescription: "అద్భుతమైన ధరలకు మంచి ఉత్పత్తులను కనుగొనండి.",
        shopNow: "ఇప్పుడే కొనండి →",
        exploreProducts: "ఉత్పత్తులను చూడండి",
        findProducts: "మీకు నచ్చిన ఉత్పత్తులను ఇక్కడ కనుగొనండి.",
        sortProducts: "ఉత్పత్తులను క్రమబద్ధీకరించండి",
        lowHigh: "ధర: తక్కువ నుండి ఎక్కువ",
        highLow: "ధర: ఎక్కువ నుండి తక్కువ",
        highestRating: "రేటింగ్: అత్యధికం ముందు",
        nameAZ: "పేరు: A నుండి Z",
        myAccount: "👤 నా ఖాతా",
        myOrders: "📦 నా ఆర్డర్లు ⌄",
        recentProducts: "🕒 ఇటీవల చూసిన ఉత్పత్తులు ⌄",
        shoppingCart: "మీ షాపింగ్ కార్ట్",
        clearCart: "🗑 కార్ట్ ఖాళీ చేయండి",
        total: "మొత్తం: ₹0",
        checkout: "చెక్‌అవుట్‌కు వెళ్లండి",
        loginTitle: "ShopEaseyy లో లాగిన్ చేయండి",
        fullName: "పూర్తి పేరు",
        emailAddress: "ఇమెయిల్ చిరునామా",
        password: "పాస్‌వర్డ్",
        showPassword: "👁 పాస్‌వర్డ్ చూపించు",
        namePlaceholder: "మీ పేరు నమోదు చేయండి",
        emailPlaceholder: "మీ ఇమెయిల్ నమోదు చేయండి",
        passwordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
        confirmPassword: "పాస్‌వర్డ్‌ను నిర్ధారించండి",
        confirmPasswordPlaceholder: "మీ పాస్‌వర్డ్‌ను మళ్లీ నమోదు చేయండి",
        footerDescription: "మీకు ఇష్టమైన షాపింగ్ ప్రదేశం.",
        copyright: "© 2026 ShopEaseyy. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
        reviews: "సమీక్షలు",
        addToCart: "కార్ట్‌కు జోడించండి",
        cartEmpty: "మీ కార్ట్ ఖాళీగా ఉంది!",
        remove: "తొలగించు",
        itemPrice: "ధర",
        subtotal: "ఉపమొత్తం",
        alreadyAccount: "ఇప్పటికే ఖాతా ఉందా? లాగిన్ చేయండి",
        noAccount: "ఖాతా లేదా? సైన్ అప్ చేయండి",
        passwordMismatch: "పాస్‌వర్డ్‌లు సరిపోలడం లేదు!",
        signupSuccess: "సైన్ అప్ విజయవంతమైంది!",
        loginSuccess: "లాగిన్ విజయవంతమైంది!",

    },

    gu: {
        login: "લૉગિન",
        signup: "સાઇન અપ",
        search: "શોધો",
        searchPlaceholder: "તમારા મનપસંદ ઉત્પાદનો શોધો...",
        wishlist: "મનપસંદ",
        cart: "કાર્ટ",
        account: "મારું ખાતું",
        myWishlist: "❤️ મારી મનપસંદ યાદી",
        clearWishlist: "🗑 મનપસંદ યાદી સાફ કરો",
        all: "બધા",
        electronics: "ઇલેક્ટ્રોનિક્સ",
        fashion: "ફેશન",
        home: "ઘર",
        skincare: "ત્વચાની સંભાળ",
        stationary: "સ્ટેશનરી",
        makeup: "મેકઅપ",
        clothes: "કપડાં",
        offer: "50% સુધીની છૂટ",
        welcome: "SHOPEASEYY માં આપનું સ્વાગત છે",
        heroTitle: "તમને ગમતી દરેક વસ્તુ, એક જ જગ્યાએ.",
        heroDescription: "આકર્ષક કિંમતે ઉત્તમ ઉત્પાદનો શોધો.",
        shopNow: "હમણાં ખરીદો →",
        exploreProducts: "ઉત્પાદનો જુઓ",
        findProducts: "તમારા મનપસંદ ઉત્પાદનો અહીં શોધો.",
        sortProducts: "ઉત્પાદનો ગોઠવો",
        lowHigh: "કિંમત: ઓછીથી વધુ",
        highLow: "કિંમત: વધુથી ઓછી",
        highestRating: "રેટિંગ: સૌથી વધુ પ્રથમ",
        nameAZ: "નામ: A થી Z",
        myAccount: "👤 મારું ખાતું",
        myOrders: "📦 મારા ઓર્ડર ⌄",
        recentProducts: "🕒 તાજેતરમાં જોયેલી વસ્તુઓ ⌄",
        shoppingCart: "તમારી શોપિંગ કાર્ટ",
        clearCart: "🗑 કાર્ટ ખાલી કરો",
        total: "કુલ: ₹0",
        checkout: "ચેકઆઉટ કરો",
        loginTitle: "ShopEaseyy માં લૉગિન કરો",
        fullName: "પૂરું નામ",
        emailAddress: "ઈમેઇલ સરનામું",
        password: "પાસવર્ડ",
        showPassword: "👁 પાસવર્ડ બતાવો",
        namePlaceholder: "તમારું નામ દાખલ કરો",
        emailPlaceholder: "તમારું ઈમેઇલ દાખલ કરો",
        passwordPlaceholder: "તમારો પાસવર્ડ દાખલ કરો",
        confirmPassword: "પાસવર્ડની પુષ્ટિ કરો",
        confirmPasswordPlaceholder: "તમારો પાસવર્ડ ફરીથી દાખલ કરો",
        footerDescription: "તમારું મનપસંદ ખરીદીનું સ્થળ.",
        copyright: "© 2026 ShopEaseyy. સર્વાધિકાર સુરક્ષિત.",   
        reviews: "સમીક્ષાઓ",
        addToCart: "કાર્ટમાં ઉમેરો",   
        cartEmpty: "તમારી કાર્ટ ખાલી છે!",
        remove: "દૂર કરો",
        itemPrice: "કિંમત",
        subtotal: "પેટા સરવાળો",
        alreadyAccount: "પહેલેથી એકાઉન્ટ છે? લોગિન કરો",
        noAccount: "એકાઉન્ટ નથી? સાઇન અપ કરો",
        passwordMismatch: "પાસવર્ડ મેળ ખાતા નથી!",
        signupSuccess: "સાઇન અપ સફળ થયું!",
        loginSuccess: "લોગિન સફળ થયું!",
    }
};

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
    const searchText = document.getElementById("searchInput").value.toLowerCase().trim();
    const currentLanguage =
    localStorage.getItem("shopEaseLanguage") || "en";

const text = translations[currentLanguage];
console.log("Language:", currentLanguage);
console.log("Wishlist:", text.wishlist);
console.log("Add to Cart:", text.addToCart);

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
         (${product.reviews || 0} ${text.reviews})
        </div>

            <button class="add-btn ${cart.some(item => Number(item.id) === Number(product.id)) ? 'active' : ''}">
       ${text.addToCart}
        </button>

            <button class="wishlist-btn ${wishlist.some(item => Number(item) === Number(product.id)) ? 'active' : ''}">
             &#9829; ${text.wishlist}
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
    const currentLanguage = localStorage.getItem("shopEaseLanguage") || "en";
    const text = translations[currentLanguage];

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
       cartItems.innerHTML = `<p>${translations[localStorage.getItem("shopEaseLanguage") || "en"].cartEmpty}</p>`;
    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <h3>${item.name}</h3>

           <p>${text.itemPrice}: ₹${item.price}</p>

            <div class="quantity-controls">
                <button class="decrease-btn">-</button>

                <span>${item.quantity}</span>

                <button class="increase-btn">+</button>
            </div>

           <p>${text.subtotal}: ₹${item.price * item.quantity}</p>

            <button class="remove-btn">${text.remove}</button>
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

   cartTotal.textContent = text.total.replace("₹0", `₹${total}`);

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
        alert(translations[
    localStorage.getItem("shopEaseLanguage") || "en"
].cartEmpty);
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
    const currentLanguage = localStorage.getItem("shopEaseLanguage") || "en";
    const text = translations[currentLanguage];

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
              ${text.addToCart}
            </button>
            <button class="wishlist-remove-btn">${text.remove}</button>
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
    alert(translations[
        localStorage.getItem("shopEaseLanguage") || "en"
    ].cartEmpty);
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
    const currentLanguage = localStorage.getItem("shopEaseLanguage") || "en";
const text = translations[currentLanguage];

document.getElementById("detailAddToCart").textContent = text.addToCart;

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
    const currentLanguage = localStorage.getItem("shopEaseLanguage") || "en";
    const text = translations[currentLanguage];

    document.getElementById("authTitle").textContent =
    isSignup ? text.signup : text.login;

    document.getElementById("authSubmit").textContent =
    isSignup ? text.signup : text.login;

    document.getElementById("nameField").style.display =
        isSignup ? "block" : "none";

    document.getElementById("confirmPasswordField").style.display =
        isSignup ? "block" : "none";

    document.getElementById("userName").required = isSignup;

    document.getElementById("confirmPassword").required = isSignup;

    document.getElementById("authMessage").textContent = "";
document.getElementById("switchAuthText").textContent =
    isSignup ? text.alreadyAccount : text.noAccount;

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
    const currentLanguage = localStorage.getItem("shopEaseLanguage") || "en";
    const text = translations[currentLanguage];

    const password = document.getElementById("userPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (authMode === "signup" && password !== confirmPassword) {

        document.getElementById("authMessage").textContent =
            text.passwordMismatch;

        return;
    }

    const message = authMode === "signup"
        ? text.signupSuccess
        : text.loginSuccess;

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

const languageSelect = document.getElementById("languageSelect");

function changeLanguage(language) {
    const text = translations[language];

    // HEADER
    document.getElementById("loginButton").textContent = text.login;
    document.getElementById("signupButton").textContent = text.signup;
    document.getElementById("searchBtn").textContent = text.search;
    document.getElementById("searchInput").placeholder = text.searchPlaceholder;

    document.getElementById("wishlistButton").innerHTML =
        `❤️ ${text.wishlist} (<span id="wishlistCount">${wishlist.length}</span>)`;

    document.getElementById("cartButton").innerHTML =
        `🛒 ${text.cart} (<span id="cartCount">${cart.length}</span>)`;

    document.getElementById("accountButton").textContent =
        `👤 ${text.account}`;

    // NAVIGATION, HERO AND PRODUCT SECTION
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (text[key] !== undefined) {
            element.textContent = text[key];
        }
    });
        // TRANSLATE INPUT PLACEHOLDERS
document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (text[key] !== undefined) {
        element.placeholder = text[key];
    
    }

    });

    // SORTING OPTIONS
    document.querySelectorAll("#sortProducts option").forEach(option => {
        const key = option.dataset.i18n;

        if (key && text[key] !== undefined) {
            option.textContent = text[key];
        }
    });
    // UPDATE CART TOTAL
const cartTotal = document.getElementById("cartTotal");

if (cartTotal) {
    const totalAmount = cartTotal.textContent.match(/₹[\d,.]+/);
    cartTotal.textContent = text.total.replace(
        "₹0",
        totalAmount ? totalAmount[0] : "₹0"
    );
}
displayProducts();
    // SAVE LANGUAGE
    localStorage.setItem("shopEaseLanguage", language);
}

languageSelect.addEventListener("change", function () {
    changeLanguage(this.value);
});

const savedLanguage = localStorage.getItem("shopEaseLanguage") || "en";
languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);
// CUSTOMER SERVICE

document.getElementById("customerServiceForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("customerServiceMessage")
    .textContent = "Your message has been submitted successfully!";

    this.reset();
});
// CUSTOMER SERVICE TOGGLE

document.getElementById("customerServiceHeading")
.addEventListener("click", function() {

    const content = document.getElementById("customerServiceContent");

    if (content.style.display === "none") {
        content.style.display = "block";
    } else {
        content.style.display = "none";
    }

});