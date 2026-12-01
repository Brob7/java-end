// BREVLITH WEBSITE


// PRODUCT INFORMATION

var products = [

    {
        id: 1,
        name: "Brevlith Pro Max",
        category: "Phones",
        price: 450000,
        description: "A powerful smartphone with a premium design.",
        image: "https://images.unsplash.com/photo-1511709268805-7e9042af9fdd?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 2,
        name: "Brevlith UltraBook",
        category: "Laptops",
        price: 850000,
        description: "A modern laptop for work and everyday use.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 3,
        name: "Brevlith Studio Headphones",
        category: "Audio",
        price: 120000,
        description: "Enjoy clear sound and comfortable listening.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 4,
        name: "Brevlith Smart Watch",
        category: "Wearables",
        price: 165000,
        description: "Stay connected and keep track of your day.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 5,
        name: "Brevlith Wireless Buds",
        category: "Audio",
        price: 75000,
        description: "Compact wireless audio for everyday listening.",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 6,
        name: "Brevlith Gaming Console",
        category: "Gaming",
        price: 550000,
        description: "Take your gaming experience to another level.",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=85"
    }

];



// WEBSITE INFORMATION

var users = [];

var currentUser = null;

var cart = [];

var selectedCategory = "All";

var totalOrders = 0;



// GET HTML ELEMENTS

var authPage = document.getElementById("authPage");

var storeApp = document.getElementById("storeApp");

var signupForm = document.getElementById("signupForm");

var loginForm = document.getElementById("loginForm");

var signupButton = document.getElementById("showSignup");

var loginButton = document.getElementById("showLogin");

var authMessage = document.getElementById("authMessage");

var productGrid = document.getElementById("productGrid");

var searchInput = document.getElementById("searchInput");



// SWITCH BETWEEN SIGNUP AND LOGIN

function showAuthForm(formName) {

    authMessage.textContent = "";

    if (formName === "signup") {

        signupForm.hidden = false;
        loginForm.hidden = true;

        signupButton.classList.add("active");
        loginButton.classList.remove("active");

    } else {

        signupForm.hidden = true;
        loginForm.hidden = false;

        loginButton.classList.add("active");
        signupButton.classList.remove("active");

    }

}



// SIGNUP BUTTON EVENTS

signupButton.addEventListener("click", function() {

    showAuthForm("signup");

});

loginButton.addEventListener("click", function() {

    showAuthForm("login");

});

document.getElementById("loginLink").addEventListener("click", function() {

    showAuthForm("login");

});

document.getElementById("signupLink").addEventListener("click", function() {

    showAuthForm("signup");

});



// CREATE ACCOUNT

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("signupName").value.trim();

    var email = document.getElementById("signupEmail").value.trim().toLowerCase();

    var password = document.getElementById("signupPassword").value;


    var emailExists = false;


    // CHECK IF THE EMAIL ALREADY EXISTS

    for (var i = 0; i < users.length; i++) {

        if (users[i].email === email) {

            emailExists = true;

        }

    }


    if (emailExists === true) {

        authMessage.textContent = "This email already has an account. Please login.";

    } else {

        // CREATE A NEW USER OBJECT

        var newUser = {

            name: name,
            email: email,
            password: password

        };


        users.push(newUser);

        currentUser = newUser;

        signupForm.reset();

        enterStore();

    }

});



// LOGIN TO ACCOUNT

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var email = document.getElementById("loginEmail").value.trim().toLowerCase();

    var password = document.getElementById("loginPassword").value;


    var userFound = false;


    // CHECK THE REGISTERED USERS

    for (var i = 0; i < users.length; i++) {

        if (users[i].email === email && users[i].password === password) {

            currentUser = users[i];

            userFound = true;

        }

    }


    if (userFound === true) {

        loginForm.reset();

        enterStore();

    } else {

        authMessage.textContent = "Account not found. Check your details or create an account.";

    }

});



// OPEN THE MAIN WEBSITE

function enterStore() {

    authPage.hidden = true;

    storeApp.hidden = false;

    updateDashboard();

    showPage("shop");

    renderProducts();

    updateCartCount();

}



// MOVE BETWEEN THE FOUR PAGES

function showPage(pageName) {

    var pages = document.querySelectorAll(".page");

    for (var i = 0; i < pages.length; i++) {

        pages[i].hidden = true;

    }


    document.getElementById(pageName + "Page").hidden = false;


    var navigationButtons = document.querySelectorAll(".nav-link");

    for (var i = 0; i < navigationButtons.length; i++) {

        navigationButtons[i].classList.remove("active");

        if (navigationButtons[i].getAttribute("data-page") === pageName) {

            navigationButtons[i].classList.add("active");

        }

    }


    if (pageName === "dashboard") {

        updateDashboard();

    }

    if (pageName === "cart") {

        renderCart();

    }

}



// NAVIGATION BUTTON EVENTS

var pageButtons = document.querySelectorAll("[data-page]");

for (var i = 0; i < pageButtons.length; i++) {

    pageButtons[i].addEventListener("click", function() {

        var pageName = this.getAttribute("data-page");

        showPage(pageName);

    });

}



// EXPLORE PRODUCTS BUTTON

document.getElementById("exploreButton").addEventListener("click", function() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});



// DISPLAY PRODUCTS

function renderProducts() {

    productGrid.innerHTML = "";

    var searchText = searchInput.value.trim().toLowerCase();

    var productsFound = 0;


    for (var i = 0; i < products.length; i++) {

        var product = products[i];


        var categoryMatches = selectedCategory === "All" ||
            product.category === selectedCategory;

        var nameMatches = product.name.toLowerCase().indexOf(searchText) !== -1;

        var descriptionMatches = product.description.toLowerCase().indexOf(searchText) !== -1;


        if (categoryMatches && (nameMatches || descriptionMatches)) {

            productsFound++;


            productGrid.innerHTML += `

                <div class="product-card">

                    <div class="product-image">

                        <img src="${product.image}" alt="${product.name}">

                    </div>

                    <div class="product-information">

                        <span class="product-category">
                            ${product.category}
                        </span>

                        <h3>${product.name}</h3>

                        <p class="product-description">
                            ${product.description}
                        </p>

                        <div class="product-bottom">

                            <span class="product-price">
                                ₦${product.price.toLocaleString("en-NG")}
                            </span>

                            <button
                                type="button"
                                class="add-button"
                                data-add="${product.id}"
                            >
                                Add to cart
                            </button>

                        </div>

                    </div>

                </div>

            `;

        }

    }


    if (productsFound === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                No products found. Try another search.
            </div>
        `;

    }


    // ADD EVENT TO EACH ADD-TO-CART BUTTON

    var addButtons = productGrid.querySelectorAll("[data-add]");

    for (var i = 0; i < addButtons.length; i++) {

        addButtons[i].addEventListener("click", function() {

            var productId = Number(this.getAttribute("data-add"));

            addToCart(productId);

        });

    }

}



// CATEGORY FILTERS

var categoryButtons = document.querySelectorAll(".category-btn");

for (var i = 0; i < categoryButtons.length; i++) {

    categoryButtons[i].addEventListener("click", function() {

        selectedCategory = this.getAttribute("data-category");


        // REMOVE ACTIVE CLASS FROM ALL CATEGORIES

        for (var j = 0; j < categoryButtons.length; j++) {

            categoryButtons[j].classList.remove("active");

        }


        // ACTIVATE THE SELECTED CATEGORY

        this.classList.add("active");


        renderProducts();

    });

}



// SEARCH PRODUCTS

searchInput.addEventListener("input", function() {

    renderProducts();

});



// FIND A PRODUCT USING ITS ID

function getProductById(productId) {

    for (var i = 0; i < products.length; i++) {

        if (products[i].id === productId) {

            return products[i];

        }

    }

    return null;

}



// ADD PRODUCT TO CART

function addToCart(productId) {

    var productExists = false;


    for (var i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            cart[i].quantity++;

            productExists = true;

        }

    }


    if (productExists === false) {

        cart.push({

            id: productId,

            quantity: 1

        });

    }


    updateCartCount();

    renderCart();

}



// UPDATE CART QUANTITY

function changeQuantity(productId, amount) {

    for (var i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            cart[i].quantity += amount;


            if (cart[i].quantity <= 0) {

                cart.splice(i, 1);

            }

            break;

        }

    }


    updateCartCount();

    renderCart();

}



// REMOVE PRODUCT FROM CART

function removeCartItem(productId) {

    for (var i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            cart.splice(i, 1);

            break;

        }

    }


    updateCartCount();

    renderCart();

}



// DISPLAY CART ITEMS

function renderCart() {

    var cartItems = document.getElementById("cartItems");

    var cartHTML = "";

    var subtotal = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <p>Your shopping cart is currently empty.</p>

                <button type="button" data-page="shop" id="emptyCartShop">
                    Start shopping →
                </button>

            </div>

        `;

        document.getElementById("subtotal").textContent = "₦0";

        document.getElementById("deliveryFee").textContent = "₦0";

        document.getElementById("totalPrice").textContent = "₦0";


        var emptyCartShop = document.getElementById("emptyCartShop");

        emptyCartShop.addEventListener("click", function() {

            showPage("shop");

        });


        return;

    }



    // GO THROUGH ALL CART ITEMS

    for (var i = 0; i < cart.length; i++) {

        var cartItem = cart[i];

        var product = getProductById(cartItem.id);


        if (product !== null) {

            var itemTotal = product.price * cartItem.quantity;

            subtotal += itemTotal;


            cartHTML += `

                <div class="cart-item">

                    <div class="cart-item-image">

                        <img src="${product.image}" alt="${product.name}">

                    </div>


                    <div class="cart-item-details">

                        <h3>${product.name}</h3>

                        <p>₦${product.price.toLocaleString("en-NG")}</p>


                        <div class="quantity-controls">

                            <button
                                type="button"
                                data-cart-action="decrease"
                                data-id="${product.id}"
                            >
                                -
                            </button>

                            <span>${cartItem.quantity}</span>

                            <button
                                type="button"
                                data-cart-action="increase"
                                data-id="${product.id}"
                            >
                                +
                            </button>

                        </div>


                        <button
                            type="button"
                            class="remove-button"
                            data-cart-action="remove"
                            data-id="${product.id}"
                        >
                            Remove item
                        </button>

                    </div>


                    <div class="cart-item-total">

                        ₦${itemTotal.toLocaleString("en-NG")}

                    </div>

                </div>

            `;

        }

    }



    cartItems.innerHTML = cartHTML;


    // CALCULATE DELIVERY AND TOTAL

    var deliveryFee = 5000;

    var total = subtotal + deliveryFee;


    document.getElementById("subtotal").textContent =
        "₦" + subtotal.toLocaleString("en-NG");

    document.getElementById("deliveryFee").textContent =
        "₦" + deliveryFee.toLocaleString("en-NG");

    document.getElementById("totalPrice").textContent =
        "₦" + total.toLocaleString("en-NG");



    // ADD EVENTS TO CART BUTTONS

    var cartButtons = cartItems.querySelectorAll("[data-cart-action]");

    for (var i = 0; i < cartButtons.length; i++) {

        cartButtons[i].addEventListener("click", function() {

            var action = this.getAttribute("data-cart-action");

            var productId = Number(this.getAttribute("data-id"));


            if (action === "increase") {

                changeQuantity(productId, 1);

            }

            if (action === "decrease") {

                changeQuantity(productId, -1);

            }

            if (action === "remove") {

                removeCartItem(productId);

            }

        });

    }

}



// UPDATE CART NUMBER IN NAVIGATION

function updateCartCount() {

    var totalItems = 0;


    for (var i = 0; i < cart.length; i++) {

        totalItems += cart[i].quantity;

    }


    document.getElementById("cartCount").textContent = totalItems;

}



// UPDATE USER DASHBOARD

function updateDashboard() {

    if (currentUser === null) {

        return;

    }


    document.getElementById("dashboardGreeting").textContent =
        "Welcome back, " + currentUser.name + ".";


    document.getElementById("dashboardName").textContent =
        currentUser.name;


    document.getElementById("dashboardEmail").textContent =
        currentUser.email;


    document.getElementById("profileAvatar").textContent =
        currentUser.name.charAt(0).toUpperCase();


    document.getElementById("orderCount").textContent =
        totalOrders;


    var totalItems = 0;


    for (var i = 0; i < cart.length; i++) {

        totalItems += cart[i].quantity;

    }


    document.getElementById("dashboardCartCount").textContent =
        totalItems;

}



// CHECKOUT

document.getElementById("checkoutButton").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty. Add a product before checkout.");

    } else {

        alert("Your demo order has been placed successfully. Thank you for shopping with BREVLITH!");


        // CLEAR THE CART AFTER CHECKOUT

        cart = [];


        totalOrders++;


        updateCartCount();

        renderCart();

        updateDashboard();

        showPage("dashboard");

    }

});



// LOGOUT

document.getElementById("logoutButton").addEventListener("click", function() {

    currentUser = null;

    cart = [];

    authPage.hidden = false;

    storeApp.hidden = true;

    signupForm.reset();

    loginForm.reset();

    authMessage.textContent = "";

    showAuthForm("login");

    updateCartCount();

});



// INITIAL WEBSITE DISPLAY

renderProducts();

renderCart();

updateCartCount();