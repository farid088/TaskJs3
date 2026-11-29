
$(document).ready(function () {

    // =====================================
    // 1. DEFAULT PRODUCTS
    // =====================================

    let defaultProducts = [
        {
            id: 1,
            name: "Wireless Headphones",
            price: 89.99,
            category: "Electronics",
            description: "High quality wireless headphones with clear sound.",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 119.99,
            category: "Electronics",
            description: "Modern smartwatch with fitness tracking.",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        },
        {
            id: 3,
            name: "Running Shoes",
            price: 74.99,
            category: "Sports",
            description: "Comfortable shoes for everyday running.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
        },
        {
            id: 4,
            name: "Backpack",
            price: 42.49,
            category: "Accessories",
            description: "Stylish backpack for school and travel.",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
        },
        {
            id: 5,
            name: "Smartphone",
            price: 499.99,
            category: "Electronics",
            description: "Modern smartphone with excellent camera.",
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
        },
        {
            id: 6,
            name: "Black T-Shirt",
            price: 24.99,
            category: "Clothing",
            description: "Simple and comfortable cotton t-shirt.",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        }
    ];


    // =====================================
    // 2. LOCAL STORAGE
    // =====================================

    let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];


    function saveProducts() {
        localStorage.setItem("products", JSON.stringify(products));
    }

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    function formatPrice(price) {
        return "$" + Number(price).toFixed(2);
    }


    // =====================================
    // 3. DISPLAY PRODUCTS
    // =====================================

    function displayProducts(list) {

        $("#productsContainer").empty();

        if (list.length === 0) {

            $("#noProducts").fadeIn();

            $("#productCount").text("0 Products");

            return;
        }

        $("#noProducts").hide();

        $("#productCount").text(list.length + " Products");

        $.each(list, function (index, product) {

            let card = $(`
                <div class="product-card" data-id="${product.id}">

                    <div class="product-image">

                        <img src="${product.image}"
                             alt="${product.name}"
                             onerror="this.src='https://placehold.co/400x300?text=No+Image'">

                    </div>

                    <div class="product-info">

                        <h3>${product.name}</h3>

                        <p class="category">${product.category}</p>

                        <p class="price">${formatPrice(product.price)}</p>

                        <button class="description-btn">
                            Show Description
                        </button>

                        <p class="description">
                            ${product.description}
                        </p>

                        <div class="product-actions">

                            <button class="add-cart" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>
                                Add To Cart
                            </button>

                            <div class="product-buttons">

                                <button class="edit-btn" data-id="${product.id}">
                                    Edit
                                </button>

                                <button class="delete-btn" data-id="${product.id}">
                                    Delete
                                </button>

                            </div>

                        </div>

                    </div>

                </div>
            `);

            $("#productsContainer").append(card);

            card.hide().slideDown(300);

        });

    }


    // =====================================
    // 4. SEARCH AND FILTER
    // =====================================

    function filterProducts() {

        let search = $("#searchInput").val().toLowerCase();

        let category = $("#categoryFilter").val();

        let sort = $("#sortPrice").val();

        let maxPrice = Number($("#priceFilter").val());

        let filtered = products.filter(function (product) {

            let nameMatch = product.name.toLowerCase().includes(search);

            let categoryMatch =
                category === "all" || product.category === category;

            let priceMatch = Number(product.price) <= maxPrice;

            return nameMatch && categoryMatch && priceMatch;

        });


        // Price sorting

        if (sort === "low") {

            filtered.sort((a, b) => a.price - b.price);

        } else if (sort === "high") {

            filtered.sort((a, b) => b.price - a.price);

        }

        displayProducts(filtered);

    }


    // Live Search - keyup

    $("#searchInput").on("keyup", function () {

        filterProducts();

    });


    // Category - change

    $("#categoryFilter").on("change", function () {

        filterProducts();

    });


    // Price Sorting

    $("#sortPrice").on("change", function () {

        filterProducts();

    });


    // Price Range

    $("#priceFilter").on("input change", function () {

        $("#priceValue").text($(this).val());

        filterProducts();

    });


    // Reset Filters

    $("#resetFilters").on("click", function () {

        $("#searchInput").val("");

        $("#categoryFilter").val("all");

        $("#sortPrice").val("default");

        $("#priceFilter").val(1000);

        $("#priceValue").text(1000);

        filterProducts();

    });


    // =====================================
    // 5. PRODUCT HOVER AND EVENTS
    // =====================================

    // Mouse Enter - Animate

    $("#productsContainer").on("mouseenter", ".product-card", function () {

        $(this).animate({

            marginTop: "-5px"

        }, 150);

    });


    // Mouse Leave

    $("#productsContainer").on("mouseleave", ".product-card", function () {

        $(this).animate({

            marginTop: "0px"

        }, 150);

    });


    // Double Click - Show / Hide Price

    $("#productsContainer").on("dblclick", ".product-card", function () {

        $(this).find(".price").fadeToggle();

    });


    // Description Toggle

    $("#productsContainer").on("click", ".description-btn", function () {

        $(this).next(".description").toggle();

    });


    // =====================================
    // 6. ADD PRODUCT TO CART
    // =====================================

    $("#productsContainer").on("click", ".add-cart", function () {

        let id = Number($(this).data("id"));

        let product = products.find(p => p.id === id);

        if (!product) return;

        let cartItem = cart.find(item => item.id === id);

        if (cartItem) {

            cartItem.quantity++;

        } else {

            cart.push({

                id: product.id,

                name: product.name,

                price: product.price,

                image: product.image,

                quantity: 1

            });

        }

        saveCart();

        displayCart();

        updateCartCount();

        $(this).text("Added!");

        let button = $(this);

        setTimeout(function () {

            button.html('<i class="fa-solid fa-cart-shopping"></i> Add To Cart');

        }, 800);

    });


    // =====================================
    // 7. CART COUNT
    // =====================================

    function updateCartCount() {

        let count = 0;

        $.each(cart, function (index, item) {

            count += item.quantity;

        });

        $("#cartCount").text(count);

    }


    // =====================================
    // 8. DISPLAY CART
    // =====================================

    function displayCart() {

        $("#cartItems").empty();

        if (cart.length === 0) {

            $("#cartItems").html(`
                <p class="empty-cart">
                    Your cart is empty!
                </p>
            `);

            $("#cartTotal").text("$0.00");

            return;
        }

        let total = 0;

        $.each(cart, function (index, item) {

            let itemTotal = item.price * item.quantity;

            total += itemTotal;

            $("#cartItems").append(`

                <div class="cart-item" data-id="${item.id}">

                    <img src="${item.image}" alt="${item.name}">

                    <div class="cart-item-info">

                        <h4>${item.name}</h4>

                        <p>${formatPrice(itemTotal)}</p>

                        <div class="quantity-controls">

                            <button class="decrease" data-id="${item.id}">
                                -
                            </button>

                            <span>${item.quantity}</span>

                            <button class="increase" data-id="${item.id}">
                                +
                            </button>

                        </div>

                    </div>

                    <button class="remove-item" data-id="${item.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            `);

        });

        $("#cartTotal").text(formatPrice(total));

    }


    // =====================================
    // 9. INCREASE QUANTITY
    // =====================================

    $("#cartItems").on("click", ".increase", function () {

        let id = Number($(this).data("id"));

        let item = cart.find(item => item.id === id);

        if (item) {

            item.quantity++;

        }

        saveCart();

        displayCart();

        updateCartCount();

    });


    // =====================================
    // 10. DECREASE QUANTITY
    // =====================================

    $("#cartItems").on("click", ".decrease", function () {

        let id = Number($(this).data("id"));

        let item = cart.find(item => item.id === id);

        if (item) {

            item.quantity--;

            if (item.quantity <= 0) {

                cart = cart.filter(item => item.id !== id);

            }

        }

        saveCart();

        displayCart();

        updateCartCount();

    });


    // =====================================
    // 11. REMOVE ITEM
    // =====================================

    $("#cartItems").on("click", ".remove-item", function () {

        let id = Number($(this).data("id"));

        let element = $(this).closest(".cart-item");

        element.fadeOut(300, function () {

            cart = cart.filter(item => item.id !== id);

            saveCart();

            displayCart();

            updateCartCount();

        });

    });


    // =====================================
    // 12. CLEAR CART
    // =====================================

    $("#clearCart").on("click", function () {

        cart = [];

        localStorage.removeItem("cart");

        displayCart();

        updateCartCount();

    });


    // =====================================
    // 13. OPEN AND CLOSE CART
    // =====================================

    $("#cartButton").on("click", function () {

        $("#cartSidebar").stop(true, true).slideToggle(300);

        $("#overlay").stop(true, true).fadeToggle(300);

    });


    $("#closeCart, #overlay").on("click", function () {

        $("#cartSidebar").stop(true, true).slideUp(300);

        $("#overlay").stop(true, true).fadeOut(300);

    });


    // =====================================
    // 14. FORM VALIDATION
    // =====================================

    function validateForm() {

        let valid = true;

        let name = $("#productName").val().trim();

        let price = $("#productPrice").val();

        let category = $("#productCategory").val();

        let image = $("#productImage").val().trim();

        let description = $("#productDescription").val().trim();


        $(".error").text("");


        if (name.length < 3) {

            $("#productName")
                .next(".error")
                .text("Product name must be at least 3 characters");

            valid = false;

        }


        if (price === "" || Number(price) <= 0) {

            $("#productPrice")
                .next(".error")
                .text("Price must be greater than 0");

            valid = false;

        }


        if (category === "") {

            $("#productCategory")
                .next(".error")
                .text("Please select a category");

            valid = false;

        }


        if (image === "") {

            $("#productImage")
                .next(".error")
                .text("Image URL cannot be empty");

            valid = false;

        }


        if (description === "") {

            $("#productDescription")
                .next(".error")
                .text("Description cannot be empty");

            valid = false;

        }

        return valid;

    }


    // =====================================
    // 15. ADD AND EDIT PRODUCT
    // =====================================

    $("#productForm").on("submit", function (event) {

        event.preventDefault();

        if (!validateForm()) {

            return;

        }


        let editId = $("#editId").val();

        let product = {

            id: editId ? Number(editId) : Date.now(),

            name: $("#productName").val().trim(),

            price: Number($("#productPrice").val()),

            category: $("#productCategory").val(),

            description: $("#productDescription").val().trim(),

            image: $("#productImage").val().trim()

        };


        // EDIT PRODUCT

        if (editId) {

            let index = products.findIndex(p => p.id === Number(editId));

            if (index !== -1) {

                products[index] = product;

            }

            // Update cart information too

            cart.forEach(item => {

                if (item.id === product.id) {

                    item.name = product.name;

                    item.price = product.price;

                    item.image = product.image;

                }

            });

            saveCart();

            $("#formTitle").text("Add New Product");

            $("#submitButton").text("Add Product");

            $("#cancelEdit").hide();

        }


        // ADD NEW PRODUCT

        else {

            products.push(product);

        }


        saveProducts();

        saveCart();

        filterProducts();

        displayCart();

        updateCartCount();


        $("#productForm")[0].reset();

        $("#editId").val("");

        $(".error").text("");

        $("#addProduct").slideDown();


    });


    // =====================================
    // 16. DELETE PRODUCT
    // =====================================

    $("#productsContainer").on("click", ".delete-btn", function () {

        let id = Number($(this).data("id"));

        let card = $(this).closest(".product-card");

        card.fadeOut(400, function () {

            products = products.filter(p => p.id !== id);

            cart = cart.filter(item => item.id !== id);

            saveProducts();

            saveCart();

            filterProducts();

            displayCart();

            updateCartCount();

        });

    });


    // =====================================
    // 17. EDIT PRODUCT
    // =====================================

    $("#productsContainer").on("click", ".edit-btn", function () {

        let id = Number($(this).data("id"));

        let product = products.find(p => p.id === id);

        if (!product) return;


        $("#editId").val(product.id);

        $("#productName").val(product.name);

        $("#productPrice").val(product.price);

        $("#productCategory").val(product.category);

        $("#productImage").val(product.image);

        $("#productDescription").val(product.description);


        $("#formTitle").text("Edit Product");

        $("#submitButton").text("Update Product");

        $("#cancelEdit").slideDown();

        $("html, body").animate({

            scrollTop: $("#addProduct").offset().top - 20

        }, 500);

    });


    // =====================================
    // 18. CANCEL EDIT
    // =====================================

    $("#cancelEdit").on("click", function () {

        $("#productForm")[0].reset();

        $("#editId").val("");

        $(".error").text("");

        $("#formTitle").text("Add New Product");

        $("#submitButton").text("Add Product");

        $(this).slideUp();

    });


    // =====================================
    // 19. INITIAL DISPLAY
    // =====================================

    displayProducts(products);

    displayCart();

    updateCartCount();


});
