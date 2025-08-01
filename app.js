// Tech Product Showroom App JavaScript

// Application State
const AppState = {
    products: [],
    categories: [],
    cart: [],
    wishlist: [],
    currentFilter: '',
    currentSort: 'default',
    theme: 'dark',
    chatOpen: false,
    cartOpen: false
};

// Product Data
const productData = {
    "categories": [
        {
            "id": "smartphones",
            "name": "Smartphones",
            "icon": "📱",
            "count": 24,
            "description": "Latest AI-powered smartphones with cutting-edge features"
        },
        {
            "id": "laptops",
            "name": "Laptops",
            "icon": "💻",
            "count": 18,
            "description": "High-performance laptops for work, gaming, and creativity"
        },
        {
            "id": "smart-home",
            "name": "Smart Home",
            "icon": "🏠",
            "count": 32,
            "description": "IoT devices and home automation solutions"
        },
        {
            "id": "wearables",
            "name": "Wearables",
            "icon": "⌚",
            "count": 15,
            "description": "Smartwatches, fitness trackers, and AR glasses"
        },
        {
            "id": "gaming",
            "name": "Gaming",
            "icon": "🎮",
            "count": 28,
            "description": "Gaming consoles, peripherals, and VR equipment"
        },
        {
            "id": "audio",
            "name": "Audio",
            "icon": "🎧",
            "count": 21,
            "description": "Premium headphones, speakers, and audio accessories"
        }
    ],
    "featuredProducts": [
        {
            "id": 1,
            "name": "QuantumPhone Pro Max",
            "category": "Smartphones",
            "price": "$1,299",
            "originalPrice": "$1,499",
            "priceValue": 1299,
            "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
            "rating": 4.8,
            "reviews": 1247,
            "features": ["AI-Powered Camera", "5G Ultra", "Holographic Display", "48-hour Battery"],
            "description": "Revolutionary smartphone with quantum processing and holographic display technology.",
            "isNew": true,
            "onSale": true
        },
        {
            "id": 2,
            "name": "UltraBook Air 15",
            "category": "Laptops",
            "price": "$2,199",
            "priceValue": 2199,
            "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
            "rating": 4.9,
            "reviews": 892,
            "features": ["M4 Pro Chip", "32GB RAM", "2TB SSD", "18-hour Battery"],
            "description": "Ultra-thin laptop with breakthrough performance and all-day battery life.",
            "isNew": true
        },
        {
            "id": 3,
            "name": "SmartHome Hub 3.0",
            "category": "Smart Home",
            "price": "$349",
            "priceValue": 349,
            "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
            "rating": 4.7,
            "reviews": 2156,
            "features": ["AI Voice Control", "Matter Compatible", "Edge Computing", "Privacy First"],
            "description": "Central hub for complete home automation with advanced AI capabilities.",
            "isPopular": true
        },
        {
            "id": 4,
            "name": "VR Infinity Headset",
            "category": "Gaming",
            "price": "$699",
            "priceValue": 699,
            "image": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&h=400&fit=crop",
            "rating": 4.6,
            "reviews": 743,
            "features": ["8K Resolution", "Haptic Feedback", "Wireless", "Eye Tracking"],
            "description": "Next-generation VR headset with immersive 8K visuals and advanced tracking.",
            "isNew": true
        },
        {
            "id": 5,
            "name": "AeroWatch Series 8",
            "category": "Wearables",
            "price": "$499",
            "priceValue": 499,
            "image": "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop",
            "rating": 4.8,
            "reviews": 1689,
            "features": ["Health Monitoring", "GPS", "7-day Battery", "Waterproof"],
            "description": "Advanced smartwatch with comprehensive health monitoring and fitness tracking.",
            "isPopular": true
        },
        {
            "id": 6,
            "name": "SonicWave Pro Earbuds",
            "category": "Audio",
            "price": "$299",
            "priceValue": 299,
            "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
            "rating": 4.7,
            "reviews": 956,
            "features": ["Active Noise Cancelling", "Spatial Audio", "30-hour Battery", "Quick Charge"],
            "description": "Premium wireless earbuds with studio-quality sound and intelligent noise cancellation."
        },
        {
            "id": 7,
            "name": "AI Camera Drone X1",
            "category": "Emerging Tech",
            "price": "$1,899",
            "priceValue": 1899,
            "image": "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop",
            "rating": 4.5,
            "reviews": 324,
            "features": ["4K AI Tracking", "Obstacle Avoidance", "45min Flight", "Foldable Design"],
            "description": "Professional drone with AI-powered tracking and obstacle avoidance."
        },
        {
            "id": 8,
            "name": "Gaming Laptop RTX 50",
            "category": "Gaming",
            "price": "$3,299",
            "priceValue": 3299,
            "image": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
            "rating": 4.8,
            "reviews": 567,
            "features": ["RTX 5080", "32GB DDR5", "240Hz Display", "Advanced Cooling"],
            "description": "Ultimate gaming laptop with next-gen graphics and performance."
        }
    ]
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadInitialData();
    setupHeroButtons();
    setupNewsletterForm();
});

function initializeApp() {
    // Set initial theme
    document.documentElement.setAttribute('data-color-scheme', AppState.theme);
    updateCartCount();
}

function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    if (searchInput) searchInput.addEventListener('input', handleSearch);
    if (searchBtn) searchBtn.addEventListener('click', handleSearch);
    
    // Filter controls - wait a bit for DOM to be ready
    setTimeout(() => {
        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        if (categoryFilter) categoryFilter.addEventListener('change', handleCategoryFilter);
        if (sortFilter) sortFilter.addEventListener('change', handleSortFilter);
    }, 100);
    
    // Cart functionality
    const cartBtn = document.querySelector('.cart-btn');
    const cartClose = document.querySelector('.cart-close');
    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (cartClose) cartClose.addEventListener('click', toggleCart);
    
    // Modal functionality
    const modal = document.getElementById('productModal');
    const modalClose = document.querySelector('.modal-close');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeModal();
        });
    }
    
    // Chat widget
    const chatToggle = document.querySelector('.chat-toggle');
    const chatClose = document.querySelector('.chat-close');
    const chatSend = document.querySelector('.chat-send');
    const chatInput = document.querySelector('.chat-input');
    
    if (chatToggle) chatToggle.addEventListener('click', toggleChat);
    if (chatClose) chatClose.addEventListener('click', toggleChat);
    if (chatSend) chatSend.addEventListener('click', sendMessage);
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
    
    // Navigation
    setupSmoothScrolling();
}

function loadInitialData() {
    AppState.products = productData.featuredProducts;
    AppState.categories = productData.categories;
    
    renderProducts(AppState.products);
    renderCategories(AppState.categories);
}

function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    if (!products.length) {
        productsGrid.innerHTML = '<div class="no-products">No products found matching your criteria.</div>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            ${renderProductBadges(product)}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="price-current">${product.price}</span>
                    ${product.originalPrice ? `<span class="price-original">${product.originalPrice}</span>` : ''}
                </div>
                ${product.features ? `
                    <ul class="product-features">
                        ${product.features.slice(0, 3).map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                ` : ''}
                <div class="product-actions">
                    <button class="btn btn--primary add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
                    <button class="btn btn--outline product-details-btn" data-product-id="${product.id}">Details</button>
                    <button class="btn btn--icon btn--outline wishlist-btn" data-product-id="${product.id}" title="Add to Wishlist">❤️</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to product buttons
    setupProductButtons();
}

function setupProductButtons() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });
    
    // Product details buttons
    document.querySelectorAll('.product-details-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            showProductDetails(productId);
        });
    });
    
    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            toggleWishlist(productId);
        });
    });
}

function renderProductBadges(product) {
    let badges = '';
    if (product.isNew) badges += '<span class="badge badge--new">New</span>';
    if (product.onSale) badges += '<span class="badge badge--sale">Sale</span>';
    if (product.isPopular) badges += '<span class="badge badge--popular">Popular</span>';
    
    return badges ? `<div class="product-badges">${badges}</div>` : '';
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '☆';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        stars += '☆';
    }
    
    return stars;
}

function renderCategories(categories) {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.name}">
            <div class="category-icon">${category.icon}</div>
            <h3 class="category-name">${category.name}</h3>
            <div class="category-count">${category.count} products</div>
            <p class="category-description">${category.description}</p>
        </div>
    `).join('');
    
    // Add event listeners to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.getAttribute('data-category');
            filterByCategory(categoryName);
        });
    });
}

function handleSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm) {
        renderProducts(AppState.products);
        return;
    }
    
    const filteredProducts = AppState.products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        (product.features && product.features.some(feature => feature.toLowerCase().includes(searchTerm)))
    );
    
    renderProducts(filteredProducts);
}

function handleCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;
    
    AppState.currentFilter = categoryFilter.value;
    applyFiltersAndSort();
}

function handleSortFilter() {
    const sortFilter = document.getElementById('sortFilter');
    if (!sortFilter) return;
    
    AppState.currentSort = sortFilter.value;
    applyFiltersAndSort();
}

function filterByCategory(categoryName) {
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.value = categoryName;
    }
    AppState.currentFilter = categoryName;
    applyFiltersAndSort();
    
    // Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function applyFiltersAndSort() {
    let filteredProducts = [...AppState.products];
    
    // Apply category filter
    if (AppState.currentFilter) {
        filteredProducts = filteredProducts.filter(product => 
            product.category === AppState.currentFilter
        );
    }
    
    // Apply sorting
    switch (AppState.currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.priceValue - b.priceValue);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.priceValue - a.priceValue);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
            break;
        default:
            // Keep original order
            break;
    }
    
    renderProducts(filteredProducts);
}

function addToCart(productId) {
    const product = AppState.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = AppState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        AppState.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    AppState.cart = AppState.cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (!cartCount) return;
    
    const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (!cartSidebar) return;
    
    AppState.cartOpen = !AppState.cartOpen;
    
    if (AppState.cartOpen) {
        cartSidebar.classList.remove('hidden');
        renderCartItems();
    } else {
        cartSidebar.classList.add('hidden');
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    if (!cartItems || !cartTotal) return;
    
    if (!AppState.cart.length) {
        cartItems.innerHTML = '<div class="empty-cart" style="padding: var(--space-20); text-align: center; color: var(--color-text-secondary);">Your cart is empty</div>';
        cartTotal.textContent = '$0';
        return;
    }
    
    cartItems.innerHTML = AppState.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} x ${item.quantity}</div>
            </div>
            <button class="btn btn--sm btn--outline remove-from-cart" data-product-id="${item.id}">Remove</button>
        </div>
    `).join('');
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-from-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            removeFromCart(productId);
        });
    });
    
    const total = AppState.cart.reduce((sum, item) => sum + (item.priceValue * item.quantity), 0);
    cartTotal.textContent = `$${total.toLocaleString()}`;
}

function showProductDetails(productId) {
    const product = AppState.products.find(p => p.id === productId);
    if (!product) return;
    
    const modalBody = document.getElementById('modalBody');
    if (!modalBody) return;
    
    modalBody.innerHTML = `
        <div class="product-detail" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-32); align-items: start;">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--radius-lg);">
            </div>
            <div class="product-detail-info">
                <div class="product-category" style="color: var(--color-text-secondary); margin-bottom: var(--space-8);">${product.category}</div>
                <h2 style="margin-bottom: var(--space-16);">${product.name}</h2>
                <div class="product-rating" style="display: flex; align-items: center; gap: var(--space-8); margin-bottom: var(--space-16);">
                    <span class="stars" style="color: #fbbf24;">${generateStars(product.rating)}</span>
                    <span class="rating-text" style="color: var(--color-text-secondary);">${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="product-price" style="margin-bottom: var(--space-16);">
                    <span class="price-current" style="font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold); color: var(--color-primary);">${product.price}</span>
                    ${product.originalPrice ? `<span class="price-original" style="text-decoration: line-through; color: var(--color-text-secondary); margin-left: var(--space-8);">${product.originalPrice}</span>` : ''}
                </div>
                <p class="product-description" style="margin-bottom: var(--space-20); line-height: var(--line-height-normal);">${product.description}</p>
                ${product.features ? `
                    <div class="product-features-full" style="margin-bottom: var(--space-24);">
                        <h4 style="margin-bottom: var(--space-12);">Key Features:</h4>
                        <ul style="list-style: none; padding: 0;">
                            ${product.features.map(feature => `<li style="margin-bottom: var(--space-8); color: var(--color-text);"><span style="color: var(--color-success); margin-right: var(--space-8);">✓</span>${feature}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                <div class="product-actions" style="display: flex; gap: var(--space-12);">
                    <button class="btn btn--primary btn--lg modal-add-to-cart" data-product-id="${product.id}">Add to Cart</button>
                    <button class="btn btn--outline btn--lg modal-wishlist" data-product-id="${product.id}">Add to Wishlist</button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners for modal buttons
    const modalAddToCart = modalBody.querySelector('.modal-add-to-cart');
    const modalWishlist = modalBody.querySelector('.modal-wishlist');
    
    if (modalAddToCart) {
        modalAddToCart.addEventListener('click', function() {
            addToCart(productId);
            closeModal();
        });
    }
    
    if (modalWishlist) {
        modalWishlist.addEventListener('click', function() {
            toggleWishlist(productId);
        });
    }
    
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function toggleWishlist(productId) {
    const product = AppState.products.find(p => p.id === productId);
    if (!product) return;
    
    const isInWishlist = AppState.wishlist.some(item => item.id === productId);
    
    if (isInWishlist) {
        AppState.wishlist = AppState.wishlist.filter(item => item.id !== productId);
        showNotification(`${product.name} removed from wishlist`);
    } else {
        AppState.wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }
}

function toggleTheme() {
    AppState.theme = AppState.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-scheme', AppState.theme);
    
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = AppState.theme === 'dark' ? '🌙' : '☀️';
    }
}

function toggleChat() {
    const chatContent = document.querySelector('.chat-content');
    if (!chatContent) return;
    
    AppState.chatOpen = !AppState.chatOpen;
    
    if (AppState.chatOpen) {
        chatContent.classList.remove('hidden');
    } else {
        chatContent.classList.add('hidden');
    }
}

function sendMessage() {
    const chatInput = document.querySelector('.chat-input');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    const chatMessages = document.querySelector('.chat-messages');
    if (!chatMessages) return;
    
    // Add user message
    chatMessages.innerHTML += `
        <div class="chat-message user" style="margin-bottom: var(--space-12);">
            <p style="background: var(--color-primary); color: var(--color-btn-primary-text); padding: var(--space-8) var(--space-12); border-radius: var(--radius-base); margin: 0; font-size: var(--font-size-sm); margin-left: auto; max-width: 80%;">${message}</p>
        </div>
    `;
    
    chatInput.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const responses = [
            "Thanks for your message! How can I help you with our tech products?",
            "I'd be happy to help you find the perfect device. What are you looking for?",
            "Great question! Let me connect you with a specialist who can assist you better.",
            "Thank you for contacting TechVault support. We'll get back to you shortly!"
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        chatMessages.innerHTML += `
            <div class="chat-message bot" style="margin-bottom: var(--space-12);">
                <p style="background: var(--color-secondary); padding: var(--space-8) var(--space-12); border-radius: var(--radius-base); margin: 0; font-size: var(--font-size-sm);">${randomResponse}</p>
            </div>
        `;
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav__link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function setupHeroButtons() {
    // Shop Now button
    const shopNowBtn = document.querySelector('.hero__actions .btn--primary');
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', function() {
            const productsSection = document.getElementById('products');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Explore Categories button
    const exploreCategoriesBtn = document.querySelector('.hero__actions .btn--outline');
    if (exploreCategoriesBtn) {
        exploreCategoriesBtn.addEventListener('click', function() {
            const categoriesSection = document.getElementById('categories');
            if (categoriesSection) {
                categoriesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

function setupNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const newsletterBtn = newsletterForm.querySelector('.btn');
        if (newsletterBtn) {
            newsletterBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                if (!emailInput) return;
                
                const email = emailInput.value.trim();
                
                if (email && email.includes('@')) {
                    showNotification('Successfully subscribed to newsletter!');
                    emailInput.value = '';
                } else {
                    showNotification('Please enter a valid email address.');
                }
            });
        }
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-success);
        color: var(--color-btn-primary-text);
        padding: var(--space-12) var(--space-20);
        border-radius: var(--radius-base);
        box-shadow: var(--shadow-lg);
        z-index: 2000;
        opacity: 0;
        transform: translateX(100%);
        transition: all var(--duration-normal) var(--ease-standard);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}