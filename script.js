/***********************
 CART SYSTEM
************************/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count (navbar)
function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if (countEl) {
        countEl.innerText = cart.length;
    }
}

// Add to cart
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

// Show cart items (cart.html)
function displayCart() {
    const cartItemsDiv = document.getElementById("cart-items");
    const totalDiv = document.getElementById("cart-total");

    if (!cartItemsDiv || !totalDiv) return;

    cartItemsDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ৳ ${item.price}</span>
                <button class="remove-btn" onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalDiv.innerText = "Total: ৳ " + total;
}

// Remove cart item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

/***********************
 CHECKOUT SYSTEM
************************/

// Show checkout summary (checkout.html)
function displayCheckout() {
    const summaryDiv = document.getElementById("order-summary");
    const totalDiv = document.getElementById("checkout-total");

    if (!summaryDiv || !totalDiv) return;

    summaryDiv.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        summaryDiv.innerHTML += `
            <div>${item.name} - ৳ ${item.price}</div>
        `;
    });

    totalDiv.innerText = "Total: ৳ " + total;
}

// Place order (Backend connected)
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderData = {
        customer: "Guest User",
        items: cart,
        payment: "Bkash",
        phone: "01623697899"
    };

    fetch("http://127.0.0.1:5000/api/order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
    })
    .then(res => res.json())
    .then(data => {
        alert("Order placed successfully!\nPlease pay via Bkash.");

        cart = [];
        localStorage.removeItem("cart");
        updateCartCount();

        window.location.href = "index.html";
    })
    .catch(() => {
        alert("Server error! Make sure backend is running.");
    });
}

/***********************
 USER AUTH SYSTEM
************************/

// Sign Up
function signup() {
    const name = document.getElementById("signup-name")?.value;
    const email = document.getElementById("signup-email")?.value;
    const password = document.getElementById("signup-password")?.value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully!");
    window.location.href = "login.html";
}

// Login
function login() {
    const email = document.getElementById("login-email")?.value;
    const password = document.getElementById("login-password")?.value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No user found. Please sign up.");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid email or password");
    }
}

/***********************
 ADMIN PANEL
************************/

let adminProducts = JSON.parse(localStorage.getItem("adminProducts")) || [];

// Add product (admin.html)
function addProduct() {
    const name = document.getElementById("product-name")?.value;
    const price = document.getElementById("product-price")?.value;

    if (!name || !price) {
        alert("Enter product name and price");
        return;
    }

    adminProducts.push({ name, price });
    localStorage.setItem("adminProducts", JSON.stringify(adminProducts));

    alert("Product added!");
    displayAdminProducts();
}

// Show admin products
function displayAdminProducts() {
    const list = document.getElementById("admin-product-list");
    if (!list) return;

    list.innerHTML = "";
    adminProducts.forEach(p => {
        list.innerHTML += `
            <div class="admin-item">
                <span>${p.name}</span>
                <span>৳ ${p.price}</span>
            </div>
        `;
    });
}

// Show orders (admin.html)
function displayOrders() {
    const ordersDiv = document.getElementById("admin-orders");
    if (!ordersDiv) return;

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    ordersDiv.innerHTML = orders.length
        ? orders.map(o => `<div class="admin-item">${o}</div>`).join("")
        : "<p>No orders yet</p>";
}

/***********************
 AUTO LOAD
************************/

updateCartCount();
displayCart();
displayCheckout();
displayAdminProducts();
displayOrders();