// AJ Cosmetics - Global App State and Controller

const AppController = {
  // Application Global State
  store: {
    cart: [],
    wishlist: [],
    theme: 'light', // 'light' or 'dark'
    filters: {
      category: 'All',
      search: '',
      sort: 'featured'
    },
    activeTab: 'desc', // Product page specifications tab
    reviewsIndex: 0
  },

  // Initialize Application
  init() {
    // 1. Load data from LocalStorage
    this.loadState();

    // 2. Setup Theme
    this.initTheme();

    // 3. Initialize Router
    this.router = new Router();
    this.setupRoutes();

    // 4. Hook scroll events (Sticky nav, Back to top)
    window.addEventListener('scroll', () => this.handleScroll());

    // 5. Event Delegation & General bindings
    this.bindEvents();

    // 6. Update Badges initially
    this.updateBadges();

    // 7. Render dynamic drawers
    this.renderCartDrawer();
    this.renderWishlistDrawer();

    // Start reviews auto-rotation
    setInterval(() => {
      if (window.location.hash === '#/home' || window.location.hash === '') {
        const nextIndex = (this.store.reviewsIndex + 1) % 3;
        this.moveReviewsSlide(nextIndex);
      }
    }, 6000);
  },

  // Save state to LocalStorage
  saveState() {
    localStorage.setItem('aj_cart', JSON.stringify(this.store.cart));
    localStorage.setItem('aj_wishlist', JSON.stringify(this.store.wishlist));
    localStorage.setItem('aj_theme', this.store.theme);
  },

  // Load state from LocalStorage
  loadState() {
    const cachedCart = localStorage.getItem('aj_cart');
    const cachedWishlist = localStorage.getItem('aj_wishlist');
    const cachedTheme = localStorage.getItem('aj_theme');

    if (cachedCart) this.store.cart = JSON.parse(cachedCart);
    if (cachedWishlist) this.store.wishlist = JSON.parse(cachedWishlist);
    if (cachedTheme) this.store.theme = cachedTheme;
  },

  // Setup SPA Route Definitions
  setupRoutes() {
    const appContent = document.getElementById('app-content');

    const render = (htmlString) => {
      appContent.innerHTML = htmlString;
      this.initAnimations();
    };

    this.router.addRoute('home', () => {
      document.title = "AJ Cosmetics | Premium Organic Luxury Cosmetics";
      this.setActiveNavLink('home');
      render(renderHome());
    });

    this.router.addRoute('shop', () => {
      document.title = "Shop the Boutique | AJ Cosmetics";
      this.setActiveNavLink('shop');
      render(renderShop());
    });

    this.router.addRoute('product/:id', (params) => {
      this.setActiveNavLink('shop');
      this.store.activeTab = 'desc'; // reset tab
      const product = products.find(p => p.id === parseInt(params.id));
      if (product) {
        document.title = `${product.name} - Boutique | AJ Cosmetics`;
      } else {
        document.title = "Product Not Found | AJ Cosmetics";
      }
      render(renderProductDetails(params));
    });

    this.router.addRoute('about', () => {
      document.title = "Our Story & Heritage | AJ Cosmetics";
      this.setActiveNavLink('about');
      render(renderAbout());
    });

    this.router.addRoute('contact', () => {
      document.title = "Contact Support Concierge | AJ Cosmetics";
      this.setActiveNavLink('contact');
      render(renderContact());
    });

    // Default route
    if (!window.location.hash) {
      this.router.navigate('home');
    }
  },

  // Sync nav active underline indicators
  setActiveNavLink(page) {
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#/${page}`) {
        a.classList.add('active');
      }
    });

    // Hide mobile menu on navigation
    const navLinks = document.getElementById('nav-links');
    if (navLinks) navLinks.classList.remove('active');
  },

  // Scroll animations observer initialization
  initAnimations() {
    const animatedCards = document.querySelectorAll('.slide-up');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animatedCards.forEach(card => observer.observe(card));
  },

  // Theme Toggler Setup
  initTheme() {
    const isDark = this.store.theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    
    // Update theme toggle icons
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
  },

  toggleTheme() {
    this.store.theme = this.store.theme === 'light' ? 'dark' : 'light';
    this.initTheme();
    this.saveState();
    this.showToast(`Switched to ${this.store.theme} mode`, 'success');
  },

  // Scroll Listener logic (Sticky navbar & back to top button)
  handleScroll() {
    const header = document.getElementById('header');
    const b2t = document.getElementById('back-to-top');

    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      b2t.classList.add('show');
    } else {
      b2t.classList.remove('show');
    }
  },

  // Bind static page event triggers
  bindEvents() {
    // Menu mobile toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
      });
    }

    // Modal click closes overlay
    const quickviewOverlay = document.getElementById('quickview-modal');
    if (quickviewOverlay) {
      quickviewOverlay.addEventListener('click', (e) => {
        if (e.target === quickviewOverlay) this.closeQuickView();
      });
    }

    // Scroll back to top click
    const b2t = document.getElementById('back-to-top');
    if (b2t) {
      b2t.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  },

  // Update navbar count badges
  updateBadges() {
    const cartCount = this.store.cart.reduce((total, item) => total + item.qty, 0);
    const wishlistCount = this.store.wishlist.length;

    const cartBadge = document.getElementById('cart-badge');
    const wishlistBadge = document.getElementById('wishlist-badge');

    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.style.display = cartCount > 0 ? 'flex' : 'none';
    }

    if (wishlistBadge) {
      wishlistBadge.textContent = wishlistCount;
      wishlistBadge.style.display = wishlistCount > 0 ? 'flex' : 'none';
    }
  },

  // --- Toast Notifications ---
  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '<i class="fas fa-check-circle"></i>';
    if (type === 'error') icon = '<i class="fas fa-exclamation-circle"></i>';
    
    toast.innerHTML = `
      ${icon}
      <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto-remove toast
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s forwards';
      toast.addEventListener('animationend', () => toast.remove());
    }, 3000);
  },

  // --- Cart Drawer Controls ---
  openCartDrawer() {
    this.closeWishlistDrawer();
    document.getElementById('cart-drawer-overlay').classList.add('open');
  },

  closeCartDrawer() {
    document.getElementById('cart-drawer-overlay').classList.remove('open');
  },

  // Add Item to Cart
  addToCart(id, qty = 1, event = null) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === id);
    if (!product || product.stock === "Out of Stock") return;

    const existingItem = this.store.cart.find(item => item.id === id);
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      this.store.cart.push({ id, qty });
    }

    this.saveState();
    this.updateBadges();
    this.renderCartDrawer();
    this.showToast(`Added ${product.name} to Cart`, 'success');
    this.openCartDrawer();
  },

  updateCartQty(id, delta) {
    const item = this.store.cart.find(item => item.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      this.removeFromCart(id);
    } else {
      this.saveState();
      this.updateBadges();
      this.renderCartDrawer();
    }
  },

  removeFromCart(id) {
    const itemIndex = this.store.cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
      const product = products.find(p => p.id === id);
      this.store.cart.splice(itemIndex, 1);
      this.saveState();
      this.updateBadges();
      this.renderCartDrawer();
      this.showToast(`Removed ${product ? product.name : 'item'} from Cart`, 'error');
    }
  },

  renderCartDrawer() {
    const drawerContent = document.getElementById('cart-drawer-content');
    const drawerFooter = document.getElementById('cart-drawer-footer');

    if (this.store.cart.length === 0) {
      drawerContent.innerHTML = `
        <div class="drawer-empty">
          <i class="fas fa-shopping-bag"></i>
          <p>Your shopping cart is empty.</p>
          <a href="#/shop" class="btn btn-secondary" onclick="app.closeCartDrawer()" style="margin-top: 20px;">Shop Our Products</a>
        </div>
      `;
      drawerFooter.style.display = 'none';
      return;
    }

    drawerFooter.style.display = 'block';
    
    let total = 0;
    const itemsHtml = this.store.cart.map(cartItem => {
      const product = products.find(p => p.id === cartItem.id);
      if (!product) return '';
      
      const itemSubtotal = product.price * cartItem.qty;
      total += itemSubtotal;

      return `
        <div class="drawer-item">
          <img src="${product.photoUrl}" alt="${product.name}" class="drawer-item-img" onerror="this.onerror=null; this.src='${product.image}'">
          <div class="drawer-item-info">
            <h4 class="drawer-item-title">${product.name}</h4>
            <div class="drawer-item-meta">${product.shade ? `Shade: ${product.shade}` : product.category}</div>
            <div class="drawer-item-controls">
              <div class="quantity-picker">
                <button class="quantity-btn" onclick="app.updateCartQty(${product.id}, -1)"><i class="fas fa-minus"></i></button>
                <span class="quantity-value">${cartItem.qty}</span>
                <button class="quantity-btn" onclick="app.updateCartQty(${product.id}, 1)"><i class="fas fa-plus"></i></button>
              </div>
              <button class="drawer-item-remove" onclick="app.removeFromCart(${product.id})" aria-label="Remove item"><i class="fas fa-trash-alt"></i></button>
            </div>
          </div>
          <div class="drawer-item-price">$${itemSubtotal.toFixed(2)}</div>
        </div>
      `;
    }).join('');

    drawerContent.innerHTML = itemsHtml;
    
    drawerFooter.innerHTML = `
      <div class="cart-subtotal">
        <span>Subtotal:</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 20px; text-align: center;">
        Taxes and shipping calculated at checkout.
      </p>
      <button class="btn btn-primary" style="width: 100%;" onclick="app.checkout()">Proceed to Secure Checkout</button>
    `;
  },

  checkout() {
    this.closeCartDrawer();
    alert(`Securing checkout session...\nThank you for shopping at AJ Cosmetics!\n(This is a demo checkout, cart will now clear.)`);
    this.store.cart = [];
    this.saveState();
    this.updateBadges();
    this.renderCartDrawer();
  },

  // --- Wishlist Drawer Controls ---
  openWishlistDrawer() {
    this.closeCartDrawer();
    document.getElementById('wishlist-drawer-overlay').classList.add('open');
  },

  closeWishlistDrawer() {
    document.getElementById('wishlist-drawer-overlay').classList.remove('open');
  },

  toggleWishlist(id, event) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === id);
    if (!product) return;

    const wishlistIndex = this.store.wishlist.findIndex(item => item.id === id);
    if (wishlistIndex > -1) {
      this.store.wishlist.splice(wishlistIndex, 1);
      this.showToast(`Removed ${product.name} from Wishlist`, 'error');
    } else {
      this.store.wishlist.push({ id });
      this.showToast(`Added ${product.name} to Wishlist`, 'success');
    }

    this.saveState();
    this.updateBadges();
    this.renderWishlistDrawer();

    // Re-render current page or update card if in catalog view to reflect visual change
    if (window.location.hash === '#/shop') {
      const card = document.querySelector(`.product-card[data-id="${id}"]`);
      if (card) {
        const heartBtn = card.querySelector('.product-wishlist-btn');
        if (heartBtn) {
          const active = this.store.wishlist.some(item => item.id === id);
          heartBtn.classList.toggle('active', active);
          heartBtn.innerHTML = active ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
        }
      }
    } else if (window.location.hash.startsWith('#/product/')) {
      const detailsHeartBtn = document.querySelector('.btn-details-wishlist');
      if (detailsHeartBtn) {
        const active = this.store.wishlist.some(item => item.id === id);
        detailsHeartBtn.classList.toggle('active', active);
        detailsHeartBtn.innerHTML = active ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
      }
    }
  },

  renderWishlistDrawer() {
    const drawerContent = document.getElementById('wishlist-drawer-content');

    if (this.store.wishlist.length === 0) {
      drawerContent.innerHTML = `
        <div class="drawer-empty">
          <i class="far fa-heart"></i>
          <p>Your wishlist is empty.</p>
          <a href="#/shop" class="btn btn-secondary" onclick="app.closeWishlistDrawer()" style="margin-top: 20px;">Browse Collection</a>
        </div>
      `;
      return;
    }

    const itemsHtml = this.store.wishlist.map(wishItem => {
      const product = products.find(p => p.id === wishItem.id);
      if (!product) return '';

      const isOutOfStock = product.stock === "Out of Stock";

      return `
        <div class="drawer-item" style="align-items: center;">
          <img src="${product.photoUrl}" alt="${product.name}" class="drawer-item-img" onerror="this.onerror=null; this.src='${product.image}'">
          <div class="drawer-item-info">
            <h4 class="drawer-item-title">${product.name}</h4>
            <div class="drawer-item-price" style="margin-bottom: 8px;">$${product.price.toFixed(2)}</div>
            <button class="btn btn-primary" style="padding: 6px 14px; font-size: 0.75rem;" 
              onclick="app.addToCart(${product.id}, 1, event); app.toggleWishlist(${product.id});" 
              ${isOutOfStock ? 'disabled' : ''}>
              Add to Bag
            </button>
          </div>
          <button class="drawer-item-remove" onclick="app.toggleWishlist(${product.id})" aria-label="Remove wishlist item"><i class="fas fa-trash-alt"></i></button>
        </div>
      `;
    }).join('');

    drawerContent.innerHTML = itemsHtml;
  },

  // --- Quick View Modal Controls ---
  openQuickView(id, event) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === id);
    if (!product) return;

    const isDiscounted = product.originalPrice > product.price;
    const isOutOfStock = product.stock === "Out of Stock";

    const modalBody = document.getElementById('quickview-modal-body');
    modalBody.innerHTML = `
      <div class="product-details-grid" style="margin-top: 0; gap: 40px;">
        <div class="gallery-container">
          <div class="gallery-main" style="height: 380px;">
            ${getProductImageHtml(product, "gallery-main-img")}
          </div>
        </div>
        <div>
          <span class="product-category">${product.category}</span>
          <h2 style="font-family: var(--font-serif); font-size: 1.8rem; margin-bottom: 10px;">${product.name}</h2>
          
          <div class="product-rating" style="margin-bottom: 16px;">
            ${getStarsHtml(product.rating)}
            <span>(${product.reviewsCount} reviews)</span>
          </div>

          <div class="details-price" style="font-size: 1.5rem; margin-bottom: 16px;">
            $${product.price.toFixed(2)}
            ${isDiscounted ? `<span class="price-original" style="font-size: 1.1rem;">$${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>

          <p class="details-desc" style="font-size: 0.9rem; margin-bottom: 20px; line-height: 1.5;">${product.description}</p>
          
          <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 20px;">
            ${product.shade ? `<strong>Shade:</strong> ${product.shade}<br>` : ''}
            <strong>Stock Status:</strong> <span style="color: ${isOutOfStock ? 'var(--error-color)' : 'var(--success-color)'}; font-weight:600;">${product.stock}</span>
          </div>

          <button class="btn btn-primary" style="width: 100%; height: 44px;" 
            onclick="app.addToCart(${product.id}, 1); app.closeQuickView();" ${isOutOfStock ? 'disabled' : ''}>
            Add To Bag
          </button>
          
          <div style="text-align: center; margin-top: 15px;">
            <a href="#/product/${product.id}" class="btn-link" onclick="app.closeQuickView()">View Full Secrets <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    `;

    document.getElementById('quickview-modal').classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  },

  closeQuickView() {
    document.getElementById('quickview-modal').classList.remove('open');
    document.body.style.overflow = ''; // Release scroll
  },

  // --- Product Detail Page Quantity Increments ---
  updateDetailsQty(delta) {
    const qtyVal = document.getElementById('details-qty-val');
    if (!qtyVal) return;
    
    let currentQty = parseInt(qtyVal.textContent);
    currentQty += delta;
    if (currentQty < 1) currentQty = 1;
    qtyVal.textContent = currentQty;
  },

  addDetailsProductToCart(id) {
    const qtyVal = document.getElementById('details-qty-val');
    const qty = qtyVal ? parseInt(qtyVal.textContent) : 1;
    
    this.addToCart(id, qty);
    
    // Reset page qty counter
    if (qtyVal) qtyVal.textContent = 1;
  },

  buyNowProduct(id) {
    const qtyVal = document.getElementById('details-qty-val');
    const qty = qtyVal ? parseInt(qtyVal.textContent) : 1;
    
    // Add to cart quietly
    const product = products.find(p => p.id === id);
    if (!product || product.stock === "Out of Stock") return;

    const existingItem = this.store.cart.find(item => item.id === id);
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      this.store.cart.push({ id, qty });
    }

    this.saveState();
    this.updateBadges();
    this.renderCartDrawer();
    
    // Open checkout directly
    this.checkout();
  },

  // Swap preview image in dynamic detail gallery
  changeDetailImage(url, thumbElement) {
    const mainImg = document.querySelector('.gallery-main-img');
    if (mainImg) mainImg.src = url;

    // Toggle active border class
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumbElement.classList.add('active');
  },

  // Zoom magnifier effect on Details page
  zoomImage(e) {
    const container = e.currentTarget;
    const img = container.querySelector('img');
    
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    img.style.transform = 'scale(1.8)';
  },

  resetZoomImage(e) {
    const container = e.currentTarget;
    const img = container.querySelector('img');
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = 'center center';
  },

  // Set Specs Tab Details
  setDetailsTab(tab) {
    this.store.activeTab = tab;
    
    // Toggle active navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Trigger selector mapping
    const activeBtn = document.querySelector(`.tab-btn[onclick*="${tab}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // Toggle showing panes
    document.querySelectorAll('.tab-pane').forEach(pane => {
      pane.classList.remove('active');
    });

    const activeIndex = tab === 'desc' ? 0 : (tab === 'ingr' ? 1 : 2);
    const targetPane = document.querySelectorAll('.tab-pane')[activeIndex];
    if (targetPane) targetPane.classList.add('active');
  },

  // Set Category Filter in Shop
  setCategoryFilter(category) {
    this.store.filters.category = category;
    
    // Re-render shop page if already in shop
    if (window.location.hash === '#/shop') {
      const shopContent = document.getElementById('app-content');
      shopContent.innerHTML = renderShop();
      this.initAnimations();
    } else {
      this.router.navigate('shop');
    }
  },

  // Handle Dynamic typing search
  handleSearchInput(val) {
    this.store.filters.search = val;
    
    // Realtime search updates the catalog layout
    const productsGrid = document.querySelector('.shop-layout main');
    if (productsGrid) {
      // Re-evaluate matching items and redraw
      this.refreshShopGrid();
    }
  },

  handleSortChange(val) {
    this.store.filters.sort = val;
    this.refreshShopGrid();
  },

  clearFilters() {
    this.store.filters.category = 'All';
    this.store.filters.search = '';
    this.store.filters.sort = 'featured';

    const searchInput = document.getElementById('shop-search');
    if (searchInput) searchInput.value = '';

    const shopContent = document.getElementById('app-content');
    shopContent.innerHTML = renderShop();
  },

  refreshShopGrid() {
    const shopLayout = document.querySelector('.shop-layout');
    if (shopLayout) {
      // Extract categories list logic
      const currentCategory = this.store.filters.category;
      
      const filteredProducts = products.filter(product => {
        const searchMatch = !this.store.filters.search || 
          product.name.toLowerCase().includes(this.store.filters.search.toLowerCase()) ||
          product.description.toLowerCase().includes(this.store.filters.search.toLowerCase());
        
        const categoryMatch = currentCategory === "All" || product.category === currentCategory;
        return searchMatch && categoryMatch;
      });

      const sortBy = this.store.filters.sort;
      if (sortBy === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
      } else if (sortBy === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
      } else if (sortBy === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
      } else {
        filteredProducts.sort((a, b) => a.id - b.id);
      }

      const mainArea = shopLayout.querySelector('main');
      
      let mainHtml = `
        <div class="shop-header-controls">
          <span class="products-count">Showing ${filteredProducts.length} premium products</span>
          <div class="sort-wrapper">
            <select class="sort-select" onchange="app.handleSortChange(this.value)" aria-label="Sort products">
              <option value="featured" ${sortBy === "featured" ? 'selected' : ''}>Featured Sort</option>
              <option value="price-low" ${sortBy === "price-low" ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-high" ${sortBy === "price-high" ? 'selected' : ''}>Price: High to Low</option>
              <option value="rating" ${sortBy === "rating" ? 'selected' : ''}>Top Rated</option>
            </select>
          </div>
        </div>
      `;

      if (filteredProducts.length === 0) {
        mainHtml += `
          <div style="text-align: center; padding: 60px 0; color: var(--text-secondary);">
            <i class="fas fa-box-open" style="font-size: 3rem; margin-bottom: 16px; color: var(--border-color);"></i>
            <p>No products found matching your search query.</p>
            <button class="btn btn-primary" style="margin-top: 20px;" onclick="app.clearFilters()">Reset Filters</button>
          </div>
        `;
      } else {
        mainHtml += `
          <div class="product-grid">
            ${filteredProducts.map(p => renderProductCard(p)).join('')}
          </div>
        `;
      }
      
      mainArea.innerHTML = mainHtml;
    }
  },

  // Testimonials slider mechanics
  moveReviewsSlide(index) {
    const slider = document.getElementById('reviews-slider');
    if (!slider) return;

    this.store.reviewsIndex = index;
    slider.style.transform = `translateX(-${index * 100}%)`;

    // Update dots style
    const dots = document.querySelectorAll('.review-nav-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
  },

  // FAQ Toggling
  toggleFaq(faqElement) {
    const isActive = faqElement.classList.contains('active');
    
    // Close other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });

    if (!isActive) {
      faqElement.classList.add('active');
    }
  },

  // Submit Contact Form Validation
  handleContactSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('contact-name');
    const email = document.getElementById('contact-email');
    const message = document.getElementById('contact-message');
    
    let isValid = true;

    // Basic Name Validation
    if (!name.value.trim()) {
      name.classList.add('invalid');
      isValid = false;
    } else {
      name.classList.remove('invalid');
    }

    // Basic Email Validation regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      email.classList.add('invalid');
      isValid = false;
    } else {
      email.classList.remove('invalid');
    }

    // Message validation
    if (!message.value.trim()) {
      message.classList.add('invalid');
      isValid = false;
    } else {
      message.classList.remove('invalid');
    }

    if (isValid) {
      this.showToast(`Concierge notified! Thank you, ${name.value.split(' ')[0]}.`, 'success');
      e.target.reset();
    } else {
      this.showToast('Please fix the highlighted errors before submitting.', 'error');
    }
  },

  // Newsletter Submission validation
  handleNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    if (email && email.value) {
      this.showToast('Subscription confirmed! Welcome to the Circle.', 'success');
      e.target.reset();
    }
  },

  // Programmatic Details Page routing
  navigateToProduct(id) {
    this.router.navigate(`product/${id}`);
  }
};

// Bind to window to allow interaction via page click listeners
window.app = AppController;
window.addEventListener('DOMContentLoaded', () => AppController.init());
