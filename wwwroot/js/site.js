// Product Data
const products = [
    {
        id: 1,
        name: "Stress Relief Herbal Tea",
        category: "stress-relief",
        price: 599,
        originalPrice: 699,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
        description: "A calming blend of chamomile, lavender, and lemon balm to help you unwind after a long day.",
        ingredients: ["Chamomile", "Lavender", "Lemon Balm", "Passionflower", "Valerian Root"],
        benefits: ["Reduces stress and anxiety", "Promotes better sleep", "Calms the nervous system", "Natural relaxation"],
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "Weight Loss Green Tea",
        category: "weight-loss",
        price: 549,
        originalPrice: 649,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
        description: "Boost your metabolism with this powerful blend of green tea, garcinia cambogia, and ginger.",
        ingredients: ["Green Tea", "Garcinia Cambogia", "Ginger", "Cinnamon", "Black Pepper"],
        benefits: ["Boosts metabolism", "Supports weight management", "Increases energy", "Aids digestion"],
        rating: 4.6,
        reviews: 89
    },
    {
        id: 3,
        name: "Immunity Booster Tea",
        category: "immunity",
        price: 649,
        originalPrice: 749,
        image: "https://images.unsplash.com/photo-1597318181409-cf64d0b3c200?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
        description: "Strengthen your immune system with turmeric, ginger, and elderberry in this powerful blend.",
        ingredients: ["Turmeric", "Ginger", "Elderberry", "Echinacea", "Vitamin C"],
        benefits: ["Strengthens immune system", "Anti-inflammatory properties", "Rich in antioxidants", "Fights infections"],
        rating: 4.9,
        reviews: 156
    },
    {
        id: 4,
        name: "Detox Cleanse Tea",
        category: "detox",
        price: 599,
        originalPrice: 699,
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
        description: "Cleanse your body naturally with dandelion, milk thistle, and nettle leaf.",
        ingredients: ["Dandelion", "Milk Thistle", "Nettle Leaf", "Burdock Root", "Fennel"],
        benefits: ["Supports liver health", "Natural detoxification", "Improves digestion", "Reduces bloating"],
        rating: 4.5,
        reviews: 78
    },
    {
        id: 5,
        name: "Energy Boost Tea",
        category: "energy",
        price: 549,
        originalPrice: 649,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
        description: "Natural energy boost with ginseng, yerba mate, and green tea for sustained vitality.",
        ingredients: ["Ginseng", "Yerba Mate", "Green Tea", "Guarana", "Rhodiola"],
        benefits: ["Increases energy levels", "Improves focus", "Reduces fatigue", "Enhances mental clarity"],
        rating: 4.7,
        reviews: 92
    },
    {
        id: 6,
        name: "Sleep Well Tea",
        category: "sleep",
        price: 599,
        originalPrice: 699,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
        description: "Drift into peaceful sleep with this soothing blend of chamomile, valerian, and melatonin herbs.",
        ingredients: ["Chamomile", "Valerian Root", "Passionflower", "Lemon Balm", "Magnolia Bark"],
        benefits: ["Promotes deep sleep", "Reduces insomnia", "Calms the mind", "Natural sleep aid"],
        rating: 4.8,
        reviews: 134
    }
];

// Global Variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentTestimonial = 0;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigation();
    updateCartCount();
    updateWishlistCount();

    // Page-specific initializations
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }

    if (document.getElementById('products-grid')) {
        loadAllProducts();
        setupProductFilters();
    }

    if (document.getElementById('cart-items-container')) {
        loadCartItems();
        updateOrderSummary();
    }

    if (document.querySelector('.testimonials-slider')) {
        initializeTestimonials();
    }

    setupForms();
    setupModals();
}

// Navigation Setup
function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featuredProducts = products.slice(0, 3);
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');

    // Add event listeners
    addProductEventListeners();
}

// Load All Products
function loadAllProducts() {
    const container = document.getElementById('products-grid');
    if (!container) return;

    container.innerHTML = products.map(product => createProductCard(product)).join('');
    updateResultsCount(products.length);

    // Add event listeners
    addProductEventListeners();
}

// Create Product Card HTML
function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    return `
        <div class="product-card" data-category="${product.category}" data-price="${product.price}" data-name="${product.name}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" data-product-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.replace('-', ' ')}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-text">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${product.price}</span>
                    <span class="original-price">₹${product.originalPrice}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn btn-outline view-details" data-product-id="${product.id}">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Add Product Event Listeners
function addProductEventListeners() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.add-to-cart').dataset.productId);
            addToCart(productId);
        });
    });

    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(e.target.closest('.wishlist-btn').dataset.productId);
            toggleWishlist(productId);
        });
    });

    // View details buttons
    document.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.view-details').dataset.productId);
            showProductModal(productId);
        });
    });
}

// Add to Cart Function
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart!`, 'success');

    // Update cart page if open
    if (document.getElementById('cart-items-container')) {
        loadCartItems();
        updateOrderSummary();
    }
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlist.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist`, 'success');
    } else {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`, 'success');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();

    // Update wishlist button states
    document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
        btn.classList.toggle('active');
    });
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
    });
}

// Update Wishlist Count
function updateWishlistCount() {
    document.querySelectorAll('.wishlist-count').forEach(el => {
        el.textContent = wishlist.length;
    });
}

// Load Cart Items
function loadCartItems() {
    const container = document.getElementById('cart-items-container');
    const emptyCart = document.getElementById('empty-cart');

    if (!container) return;

    if (cart.length === 0) {
        container.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }

    container.style.display = 'block';
    emptyCart.style.display = 'none';

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
            </div>
            <div class="item-price">₹${item.price}</div>
            <div class="quantity-controls">
                <button class="qty-btn minus" data-product-id="${item.id}">-</button>
                <input type="number" class="qty-input" value="${item.quantity}" min="1" data-product-id="${item.id}">
                <button class="qty-btn plus" data-product-id="${item.id}">+</button>
            </div>
            <button class="remove-btn" data-product-id="${item.id}">Remove</button>
        </div>
    `).join('');

    // Add event listeners for cart actions
    setupCartEventListeners();
}

// Setup Cart Event Listeners
function setupCartEventListeners() {
    // Quantity buttons
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            const isPlus = e.target.classList.contains('plus');
            updateQuantity(productId, isPlus ? 1 : -1);
        });
    });

    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            removeFromCart(productId);
        });
    });

    // Clear cart button
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
    updateOrderSummary();
}

// Remove from Cart
function removeFromCart(productId) {
    const productIndex = cart.findIndex(item => item.id === productId);
    if (productIndex > -1) {
        const product = cart[productIndex];
        cart.splice(productIndex, 1);
        localStorage.setItem('cart', JSON.stringify(cart));

        showNotification(`${product.name} removed from cart`, 'success');
        loadCartItems();
        updateCartCount();
        updateOrderSummary();
    }
}

// Clear Cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
        updateOrderSummary();
        showNotification('Cart cleared', 'success');
    }
}

// Update Order Summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const tax = Math.round(subtotal * 0.18);
    const discount = parseInt(document.getElementById('discount-amount')?.textContent.replace('₹', '').replace('-', '') || '0');
    const total = subtotal + shipping + tax - discount;

    const elements = {
        subtotal: document.getElementById('subtotal'),
        shipping: document.getElementById('shipping'),
        tax: document.getElementById('tax'),
        total: document.getElementById('total')
    };

    if (elements.subtotal) elements.subtotal.textContent = `₹${subtotal}`;
    if (elements.shipping) elements.shipping.textContent = subtotal > 500 ? 'Free' : `₹${shipping}`;
    if (elements.tax) elements.tax.textContent = `₹${tax}`;
    if (elements.total) elements.total.textContent = `₹${total}`;
}

// Product Filters Setup
function setupProductFilters() {
    // Category filters
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener('change', filterProducts);
    });

    // Price filter
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            document.getElementById('max-price').textContent = `₹${e.target.value}`;
            filterProducts();
        });
    }

    // Sort filter
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }

    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
}

// Filter Products
function filterProducts() {
    const selectedCategory = document.querySelector('input[name="category"]:checked')?.value || 'all';
    const maxPrice = parseInt(document.getElementById('price-range')?.value || '999');
    const sortBy = document.getElementById('sort-select')?.value || 'default';

    let filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });

    // Sort products
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    const container = document.getElementById('products-grid');
    if (container) {
        container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
        addProductEventListeners();
        updateResultsCount(filteredProducts.length);
    }
}

// Update Results Count
function updateResultsCount(count) {
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
    }
}

// Show Product Modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    if (!modal) return;

    const isInWishlist = wishlist.some(item => item.id === product.id);
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    // Populate modal content
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-rating').innerHTML = stars;
    document.getElementById('modal-reviews').textContent = `(${product.reviews} reviews)`;
    document.getElementById('modal-price').textContent = `₹${product.price}`;
    document.getElementById('modal-original-price').textContent = `₹${product.originalPrice}`;
    document.getElementById('modal-description').textContent = product.description;

    // Ingredients
    const ingredientsList = document.getElementById('modal-ingredients');
    ingredientsList.innerHTML = product.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('');

    // Benefits
    const benefitsList = document.getElementById('modal-benefits');
    benefitsList.innerHTML = product.benefits.map(benefit => `<li>${benefit}</li>`).join('');

    // Update wishlist button
    const wishlistBtn = document.getElementById('wishlist-btn-modal');
    wishlistBtn.classList.toggle('active', isInWishlist);

    // Add event listeners
    document.getElementById('add-to-cart-modal').onclick = () => {
        const quantity = parseInt(document.getElementById('quantity').value);
        addToCart(productId, quantity);
    };

    wishlistBtn.onclick = () => toggleWishlist(productId);

    // Quantity controls
    document.querySelector('.qty-btn.minus').onclick = () => {
        const qty = document.getElementById('quantity');
        if (qty.value > 1) qty.value = parseInt(qty.value) - 1;
    };

    document.querySelector('.qty-btn.plus').onclick = () => {
        const qty = document.getElementById('quantity');
        if (qty.value < 10) qty.value = parseInt(qty.value) + 1;
    };

    modal.style.display = 'block';
}

// Initialize Testimonials
function initializeTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (testimonials.length === 0) return;

    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        testimonials[index].classList.add('active');
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }

    function prevTestimonial() {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

    // Auto-rotate testimonials
    setInterval(nextTestimonial, 5000);
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Setup Forms
function setupForms() {
    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            e.target.reset();
        });
    }

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            e.target.reset();
        });
    }

    // Coupon form
    const applyCouponBtn = document.getElementById('apply-coupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }
}

// Apply Coupon
function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value.trim().toUpperCase();
    const discountSection = document.getElementById('coupon-discount');
    const discountAmount = document.getElementById('discount-amount');

    const validCoupons = {
        'WELCOME10': 10,
        'SAVE20': 20,
        'HERBAL15': 15
    };

    if (validCoupons[couponCode]) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discount = Math.round(subtotal * validCoupons[couponCode] / 100);

        discountAmount.textContent = `-₹${discount}`;
        discountSection.style.display = 'flex';

        showNotification(`Coupon applied! You saved ₹${discount}`, 'success');
        updateOrderSummary();
    } else {
        showNotification('Invalid coupon code', 'error');
    }
}

// Setup Modals
function setupModals() {
    // Close modal when clicking X or outside
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Your cart is empty', 'error');
                return;
            }
            const checkoutModal = document.getElementById('checkout-modal');
            if (checkoutModal) {
                checkoutModal.style.display = 'block';
            }
        });
    }

    setupCheckoutFlow();
}

// Setup Checkout Flow
function setupCheckoutFlow() {
    // Step navigation
    document.querySelectorAll('.next-step').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const nextStep = e.target.dataset.next;
            if (nextStep) {
                showCheckoutStep(nextStep);
            }
        });
    });

    document.querySelectorAll('.prev-step').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const prevStep = e.target.dataset.prev;
            if (prevStep) {
                showCheckoutStep(prevStep);
            }
        });
    });
}

// Show Checkout Step
function showCheckoutStep(stepNumber) {
    // Update step indicators
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    const activeStep = document.querySelector(`.step[data-step="${stepNumber}"]`);
    if (activeStep) activeStep.classList.add('active');

    // Show/hide step content
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.style.display = 'none';
    });
    const currentStep = document.getElementById(`step-${stepNumber}`);
    if (currentStep) currentStep.style.display = 'block';

    // Handle order placement
    if (stepNumber === '3') {
        placeOrder();
    }
}

// Place Order
function placeOrder() {
    const orderId = 'HB' + Date.now();
    const total = document.getElementById('total').textContent;

    document.getElementById('order-id').textContent = orderId;
    document.getElementById('order-total').textContent = total;

    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}
