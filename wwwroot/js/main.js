// ===== HERBAL TEA WEBSITE - MAIN JAVASCRIPT ===== //

// Global Variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentTestimonial = 0;

// Sample Products Data
const products = [
    {
        id: 1,
        name: "Stress Relief Blend",
        category: "stress-relief",
        price: 24.99,
        originalPrice: 29.99,
        image: "https://picsum.photos/400/300?random=1",
        description: "A calming blend of chamomile, lavender, and lemon balm to help you unwind.",
        ingredients: ["Chamomile", "Lavender", "Lemon Balm", "Passionflower"],
        benefits: ["Reduces stress", "Promotes relaxation", "Improves sleep quality"],
        badge: "Popular"
    },
    {
        id: 2,
        name: "Weight Loss Tea",
        category: "weight-loss",
        price: 27.99,
        originalPrice: 32.99,
        image: "https://picsum.photos/400/300?random=2",
        description: "Natural metabolism booster with green tea, ginger, and garcinia cambogia.",
        ingredients: ["Green Tea", "Ginger", "Garcinia Cambogia", "Oolong Tea"],
        benefits: ["Boosts metabolism", "Supports weight management", "Increases energy"],
        badge: "Best Seller"
    },
    {
        id: 3,
        name: "Immunity Booster",
        category: "immunity",
        price: 22.99,
        originalPrice: null,
        image: "https://picsum.photos/400/300?random=3",
        description: "Powerful immune support with echinacea, elderberry, and vitamin C herbs.",
        ingredients: ["Echinacea", "Elderberry", "Ginger", "Turmeric", "Rose Hip"],
        benefits: ["Strengthens immunity", "Rich in antioxidants", "Natural vitamin C"],
        badge: "New"
    },
    {
        id: 4,
        name: "Digestive Wellness",
        category: "digestive",
        price: 21.99,
        originalPrice: 25.99,
        image: "https://picsum.photos/400/300?random=4",
        description: "Gentle digestive support with peppermint, fennel, and ginger.",
        ingredients: ["Peppermint", "Fennel", "Ginger", "Chamomile", "Licorice Root"],
        benefits: ["Aids digestion", "Reduces bloating", "Soothes stomach"],
        badge: null
    },
    {
        id: 5,
        name: "Energy Boost Blend",
        category: "energy",
        price: 26.99,
        originalPrice: null,
        image: "https://picsum.photos/400/300?random=5",
        description: "Natural energy enhancement with yerba mate, ginseng, and guarana.",
        ingredients: ["Yerba Mate", "Ginseng", "Guarana", "Green Tea", "Ginkgo Biloba"],
        benefits: ["Increases energy", "Improves focus", "Natural caffeine"],
        badge: "Popular"
    },
    {
        id: 6,
        name: "Detox Cleanse",
        category: "detox",
        price: 29.99,
        originalPrice: 34.99,
        image: "https://picsum.photos/400/300?random=6",
        description: "Gentle detox blend with dandelion, milk thistle, and nettle leaf.",
        ingredients: ["Dandelion", "Milk Thistle", "Nettle Leaf", "Burdock Root"],
        benefits: ["Supports liver health", "Natural detox", "Cleanses system"],
        badge: "Premium"
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigation();
    setupTestimonialSlider();
    loadFeaturedProducts();
    loadAllProducts(); // Load products on products page
    setupNewsletterForm();
    updateCartCount();
    setupProductFilters();
    setupCartFunctionality();
    setupNotifications();
}

// ===== NAVIGATION ===== //
function setupNavigation() {
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== TESTIMONIAL SLIDER ===== //
function setupTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (testimonials.length === 0) return;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.toggle('active', i === index);
        });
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

    // Auto-advance testimonials
    setInterval(nextTestimonial, 5000);
}

// ===== PRODUCTS ===== //
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featuredProducts = products.slice(0, 3);
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    
    // Add event listeners to product cards
    setupProductCardEvents();
}

function loadAllProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;

    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add event listeners to product cards
    setupProductCardEvents();
}

function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const originalPriceHTML = product.originalPrice ? 
        `<span class="original-price">$${product.originalPrice}</span>` : '';
    const badgeHTML = product.badge ? 
        `<div class="product-badge">${product.badge}</div>` : '';

    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="handleImageError(this)">
                ${badgeHTML}
                <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" data-product-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.replace('-', ' ')}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    <span class="price">$${product.price}</span>
                    ${originalPriceHTML}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

function setupProductCardEvents() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            addToCart(productId);
        });
    });

    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            toggleWishlist(productId);
        });
    });
}

// ===== CART FUNCTIONALITY ===== //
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
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    }
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
    }
}

function updateCartDisplay() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartSummary = document.querySelector('.cart-summary');
    
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>Your cart is empty</h3>
                <p>Add some delicious herbal teas to get started!</p>
                <a href="/Home/Product" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">$${item.price}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" 
                           onchange="updateCartQuantity(${item.id}, parseInt(this.value))">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const summaryContainer = document.querySelector('.cart-summary');
    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <div class="coupon-section">
                <div class="coupon-form">
                    <input type="text" class="coupon-input" placeholder="Coupon code">
                    <button class="apply-coupon">Apply</button>
                </div>
            </div>
            <a href="/Home/Checkout" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                Proceed to Checkout
            </a>
        `;
    }
}

function setupCartFunctionality() {
    // Load cart display if on cart page
    if (window.location.pathname.includes('Cart')) {
        updateCartDisplay();
    }
}

// ===== WISHLIST ===== //
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist`, 'info');
    } else {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`, 'success');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // Update wishlist button appearance
    const wishlistBtn = document.querySelector(`[data-product-id="${productId}"].wishlist-btn`);
    if (wishlistBtn) {
        wishlistBtn.classList.toggle('active');
    }
}

// ===== PRODUCT FILTERS ===== //
function setupProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sort-select');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterProducts(category);
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
}

function filterProducts(category) {
    const filteredProducts = category === 'all' ? 
        products : products.filter(p => p.category === category);
    
    displayProducts(filteredProducts);
}

function sortProducts(sortBy) {
    let sortedProducts = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'popular':
            sortedProducts.sort((a, b) => (b.badge === 'Popular' ? 1 : 0) - (a.badge === 'Popular' ? 1 : 0));
            break;
    }
    
    displayProducts(sortedProducts);
}

function displayProducts(productsToShow) {
    // Try to find the products container (for products page)
    let container = document.getElementById('products-container');
    
    // If not found, try the full products grid
    if (!container) {
        container = document.querySelector('.products-grid-full');
    }
    
    if (!container) return;

    container.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    setupProductCardEvents();
}

// ===== NEWSLETTER ===== //
function setupNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // Simulate newsletter signup
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        this.reset();
    });
}

// ===== NOTIFICATIONS ===== //
function setupNotifications() {
    // Create notification container if it doesn't exist
    if (!document.getElementById('notification')) {
        const notification = document.createElement('div');
        notification.id = 'notification';
        notification.className = 'notification';
        document.body.appendChild(notification);
    }
}

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ===== CONTACT FORM ===== //
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        this.reset();
    });
}

// ===== CHECKOUT FUNCTIONALITY ===== //
function setupCheckout() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            paymentMethods.forEach(m => m.classList.remove('selected'));
            this.classList.add('selected');
            
            const radio = this.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        });
    });

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processCheckout();
        });
    }
}

function processCheckout() {
    // Simulate checkout process
    showNotification('Processing your order...', 'info');
    
    setTimeout(() => {
        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        showNotification('Order placed successfully! You will receive a confirmation email shortly.', 'success');
        
        // Redirect to success page or home
        setTimeout(() => {
            window.location.href = '/';
        }, 2000);
    }, 2000);
}

// ===== UTILITY FUNCTIONS ===== //
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== SEARCH FUNCTIONALITY ===== //
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    const debouncedSearch = debounce(performSearch, 300);
    searchInput.addEventListener('input', function() {
        debouncedSearch(this.value);
    });
}

function performSearch(query) {
    if (!query.trim()) {
        displayProducts(products);
        return;
    }

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );

    displayProducts(filteredProducts);
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    setupContactForm();
    setupCheckout();
    setupSearch();
});

// ===== IMAGE ERROR HANDLING ===== //
function handleImageError(img) {
    // Create a simple colored placeholder with tea icon
    const colors = ['#4a7c59', '#2d5016', '#8fbc8f', '#d4af37'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Create SVG placeholder
    const svgPlaceholder = `data:image/svg+xml;base64,${btoa(`
        <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="300" fill="${randomColor}" opacity="0.1"/>
            <text x="200" y="140" font-family="Arial, sans-serif" font-size="60" fill="${randomColor}" text-anchor="middle">🍃</text>
            <text x="200" y="180" font-family="Arial, sans-serif" font-size="16" fill="${randomColor}" text-anchor="middle">Herbal Tea</text>
        </svg>
    `)}`;
    
    img.src = svgPlaceholder;
    img.style.objectFit = 'contain';
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleWishlist = toggleWishlist;
window.handleImageError = handleImageError;
