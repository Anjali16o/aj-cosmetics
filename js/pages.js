// AJ Cosmetics - Page Template Renderers

// Helper to get HTML for star ratings
function getStarsHtml(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      html += '<i class="fas fa-star"></i>';
    } else if (i === fullStars + 1 && halfStar) {
      html += '<i class="fas fa-star-half-alt"></i>';
    } else {
      html += '<i class="far fa-star"></i>';
    }
  }
  return html;
}

// Helper to render product image with SVG fallback
function getProductImageHtml(product, className = "product-image") {
  return `<img src="${product.photoUrl}" alt="${product.name}" class="${className}" onerror="this.onerror=null; this.src='${product.image}'">`;
}

// Render Home Page
function renderHome() {
  // Grab a few featured products (e.g. ID 1, 2, 5, 12)
  const featuredIds = [1, 2, 5, 12];
  const featuredProducts = products.filter(p => featuredIds.includes(p.id));

  // Best Sellers (e.g. ID 3, 6, 9, 11)
  const bestSellerIds = [3, 6, 9, 11];
  const bestSellers = products.filter(p => bestSellerIds.includes(p.id));

  return `
    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-content">
          <span class="hero-tag">Aesthetic Luxury</span>
          <h1 class="hero-title">Reveal Your <span>Natural Radiance</span></h1>
          <p class="hero-desc">Experience organic, premium cosmetics crafted to nourish your skin and elevate your beauty ritual. Formulated with botanical elements.</p>
          <a href="#/shop" class="btn btn-primary">Shop The Collection <i class="fas fa-arrow-right"></i></a>
        </div>
        <div class="hero-image-wrapper">
          <div class="hero-img-bg"></div>
          <img src="assets/hero_banner.png" alt="AJ Cosmetics Hero Display" class="hero-img" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'">
        </div>
      </div>
    </section>

    <!-- Brand Highlights -->
    <section class="section">
      <div class="container text-center">
        <h2 class="section-title">Why AJ Cosmetics</h2>
        <p class="section-subtitle">Pure, Clean, Luxury Beauty</p>
        <div class="highlights-grid">
          <div class="highlight-card slide-up">
            <div class="highlight-icon"><i class="fas fa-leaf"></i></div>
            <h3>100% Organic</h3>
            <p>Formulated with botanical extracts and essential oils.</p>
          </div>
          <div class="highlight-card slide-up">
            <div class="highlight-icon"><i class="fas fa-paw"></i></div>
            <h3>Cruelty-Free</h3>
            <p>We do not test on animals, certified ethical practices.</p>
          </div>
          <div class="highlight-card slide-up">
            <div class="highlight-icon"><i class="fas fa-hand-holding-heart"></i></div>
            <h3>Dermatologist Tested</h3>
            <p>Hypoallergenic products, safe for all sensitive skin types.</p>
          </div>
          <div class="highlight-card slide-up">
            <div class="highlight-icon"><i class="fas fa-recycle"></i></div>
            <h3>Eco-Friendly</h3>
            <p>Recyclable, premium glass jars and sustainable boxes.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="section" style="background-color: var(--bg-secondary);">
      <div class="container text-center">
        <h2 class="section-title">Shop by Category</h2>
        <p class="section-subtitle">Find your exact beauty essentials</p>
        <div class="categories-grid">
          <a href="#/shop" onclick="app.setCategoryFilter('Lipsticks')" class="category-card">
            <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80" alt="Lipsticks Category" class="category-img">
            <div class="category-overlay">
              <h3>Lipsticks</h3>
              <span>Explore Colors <i class="fas fa-chevron-right"></i></span>
            </div>
          </a>
          <a href="#/shop" onclick="app.setCategoryFilter('Serums')" class="category-card">
            <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80" alt="Skin Care Category" class="category-img">
            <div class="category-overlay">
              <h3>Skin Care Serums</h3>
              <span>Nourish & Treat <i class="fas fa-chevron-right"></i></span>
            </div>
          </a>
          <a href="#/shop" onclick="app.setCategoryFilter('Makeup Kit')" class="category-card">
            <img src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80" alt="Makeup Kits" class="category-img">
            <div class="category-overlay">
              <h3>Luxury Makeup Kits</h3>
              <span>Complete Sets <i class="fas fa-chevron-right"></i></span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Featured Products</h2>
          <p class="section-subtitle">Exquisite Handpicked Selections</p>
        </div>
        <div class="product-grid">
          ${featuredProducts.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Promotional Banner -->
    <section class="section container">
      <div class="promo-banner">
        <div class="promo-grid">
          <div class="promo-content">
            <span class="promo-tag">Limited Time offer</span>
            <h2 class="promo-title">The Summer Glow Set</h2>
            <p class="promo-desc">Receive a complimentary luxury cosmetics bag and Tinted Lip Balm with any purchase of foundations and serums. Code automatically applied at checkout.</p>
            <a href="#/shop" class="btn btn-primary">Discover More</a>
          </div>
          <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" alt="Promotion Glow Set" class="promo-image">
        </div>
      </div>
    </section>

    <!-- Best Sellers -->
    <section class="section">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">Best Sellers</h2>
          <p class="section-subtitle">Beloved by our global clientele</p>
        </div>
        <div class="product-grid">
          ${bestSellers.map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Customer Reviews Carousel -->
    <section class="section" style="background-color: var(--bg-secondary);">
      <div class="container">
        <div class="text-center">
          <h2 class="section-title">What They Say</h2>
          <p class="section-subtitle">Client Testimonials</p>
        </div>
        <div class="reviews-container">
          <div class="reviews-slider" id="reviews-slider">
            <div class="review-slide">
              <div class="review-stars">${getStarsHtml(5)}</div>
              <p class="review-quote">"The Radiant Silk Foundation feels completely weightless. It stays smooth all day without settling into lines. AJ Cosmetics is my absolute favorite brand now!"</p>
              <h4 class="review-author">Sophia Loren</h4>
              <p class="review-role">Verified Buyer</p>
            </div>
            <div class="review-slide">
              <div class="review-stars">${getStarsHtml(5)}</div>
              <p class="review-quote">"Unbelievable quality! The Rich Honey Moisturizer has completely revived my dry skin. And I love the luxury glass containers. Truly premium."</p>
              <h4 class="review-author">Evelyn Harper</h4>
              <p class="review-role">Skin Enthusiast</p>
            </div>
            <div class="review-slide">
              <div class="review-stars">${getStarsHtml(5)}</div>
              <p class="review-quote">"The Velvet Matte Lipstick in Desert Rose has the perfect neutral undertone. It matches all my outfits and doesn't dry my lips at all. Worth every single dollar."</p>
              <h4 class="review-author">Amara Sterling</h4>
              <p class="review-role">Makeup Artist</p>
            </div>
          </div>
          <div class="reviews-nav">
            <span class="review-nav-dot active" onclick="app.moveReviewsSlide(0)"></span>
            <span class="review-nav-dot" onclick="app.moveReviewsSlide(1)"></span>
            <span class="review-nav-dot" onclick="app.moveReviewsSlide(2)"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="section newsletter-section">
      <div class="container">
        <div class="newsletter-box">
          <h2>Join the Circle</h2>
          <p>Subscribe to receive early access to new collections, exclusive launch offers, and expert beauty advice.</p>
          <form class="newsletter-form" onsubmit="app.handleNewsletter(event)">
            <input type="email" placeholder="Your Email Address" class="newsletter-input" required id="newsletter-email">
            <button type="submit" class="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

// Render Product Card
function renderProductCard(product) {
  const isDiscounted = product.originalPrice > product.price;
  const discountPercent = isDiscounted ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  const isOutOfStock = product.stock === "Out of Stock";
  const isWishlisted = app.store.wishlist.some(item => item.id === product.id);

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-badges">
        ${isDiscounted ? `<span class="badge-sale">-${discountPercent}%</span>` : ''}
        ${isOutOfStock ? `<span class="badge-outofstock">SOLD OUT</span>` : ''}
      </div>
      <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist(${product.id}, event)" aria-label="Add to Wishlist">
        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
      </button>
      <div class="product-image-container" onclick="app.navigateToProduct(${product.id})">
        ${getProductImageHtml(product)}
        <div class="product-action-overlay">
          <button class="btn-quickview" onclick="app.openQuickView(${product.id}, event)">Quick View</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title"><a href="#/product/${product.id}">${product.name}</a></h3>
        <div class="product-rating">
          ${getStarsHtml(product.rating)}
          <span>(${product.reviewsCount})</span>
        </div>
        <div class="product-price-row">
          <div class="product-price">
            $${product.price.toFixed(2)}
            ${isDiscounted ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="btn-add-cart" onclick="app.addToCart(${product.id}, 1, event)" ${isOutOfStock ? 'disabled' : ''} aria-label="Add to Cart">
            <i class="fas fa-shopping-bag"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Render Shop Page
function renderShop() {
  const currentCategory = app.store.filters.category;
  const categories = ["All", ...new Set(products.map(p => p.category))];

  // Perform search and filtering logic on products
  const filteredProducts = products.filter(product => {
    // Search query match
    const searchMatch = !app.store.filters.search || 
      product.name.toLowerCase().includes(app.store.filters.search.toLowerCase()) ||
      product.description.toLowerCase().includes(app.store.filters.search.toLowerCase());
    
    // Category match
    const categoryMatch = currentCategory === "All" || product.category === currentCategory;

    return searchMatch && categoryMatch;
  });

  // Perform sorting
  const sortBy = app.store.filters.sort;
  if (sortBy === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else {
    // Default / Featured
    filteredProducts.sort((a, b) => a.id - b.id);
  }

  const categoryListHtml = categories.map(cat => {
    const isActive = currentCategory === cat;
    const count = cat === "All" ? products.length : products.filter(p => p.category === cat).length;
    return `
      <li class="filter-item">
        <a href="#/shop" class="filter-link ${isActive ? 'active' : ''}" onclick="app.setCategoryFilter('${cat}')">
          <span>${cat}</span>
          <span class="filter-count">${count}</span>
        </a>
      </li>
    `;
  }).join('');

  return `
    <section class="section" style="padding-top: calc(var(--header-height) + 40px);">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">The Boutique</h1>
          <p class="section-subtitle">Exquisite Formulas for Daily Beauty</p>
        </div>

        <div class="shop-layout">
          <!-- Left Sidebar Filters -->
          <aside class="shop-sidebar">
            <div class="search-container">
              <input type="text" placeholder="Search products..." class="search-input" value="${app.store.filters.search}" oninput="app.handleSearchInput(this.value)" id="shop-search">
              <i class="fas fa-search search-icon"></i>
            </div>

            <div class="filter-group">
              <h3 class="filter-title">Categories</h3>
              <ul class="filter-list">
                ${categoryListHtml}
              </ul>
            </div>
            
            <div class="filter-group">
              <h3 class="filter-title">Brand Commitments</h3>
              <ul class="filter-list" style="font-size: 0.85rem; color: var(--text-secondary); line-height: 2;">
                <li><i class="fas fa-check text-accent" style="color: var(--accent-color); margin-right: 8px;"></i> Vegan friendly</li>
                <li><i class="fas fa-check text-accent" style="color: var(--accent-color); margin-right: 8px;"></i> Cruelty-free</li>
                <li><i class="fas fa-check text-accent" style="color: var(--accent-color); margin-right: 8px;"></i> Paraben-free</li>
                <li><i class="fas fa-check text-accent" style="color: var(--accent-color); margin-right: 8px;"></i> Gluten-free</li>
              </ul>
            </div>
          </aside>

          <!-- Right Grid View -->
          <main>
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

            ${filteredProducts.length === 0 ? `
              <div style="text-align: center; padding: 60px 0; color: var(--text-secondary);">
                <i class="fas fa-box-open" style="font-size: 3rem; margin-bottom: 16px; color: var(--border-color);"></i>
                <p>No products found matching your active criteria.</p>
                <button class="btn btn-primary" style="margin-top: 20px;" onclick="app.clearFilters()">Reset Filters</button>
              </div>
            ` : `
              <div class="product-grid">
                ${filteredProducts.map(p => renderProductCard(p)).join('')}
              </div>
            `}
          </main>
        </div>
      </div>
    </section>
  `;
}

// Render Product Details Page
function renderProductDetails(params) {
  const productId = parseInt(params.id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return `
      <section class="section" style="padding-top: calc(var(--header-height) + 60px); text-align: center;">
        <div class="container">
          <h2 class="section-title">Product Not Found</h2>
          <p>The product you are searching for does not exist or has been removed.</p>
          <a href="#/shop" class="btn btn-primary" style="margin-top: 20px;">Back to Shop</a>
        </div>
      </section>
    `;
  }

  const isDiscounted = product.originalPrice > product.price;
  const isOutOfStock = product.stock === "Out of Stock";
  const isWishlisted = app.store.wishlist.some(item => item.id === product.id);

  // Find related products (same category or general)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Fallback related products if none in same category
  if (relatedProducts.length === 0) {
    relatedProducts.push(...products.filter(p => p.id !== product.id).slice(0, 4));
  }

  // Active tab state logic
  const activeTab = app.store.activeTab || 'desc';

  return `
    <section class="section" style="padding-top: calc(var(--header-height) + 40px);">
      <div class="container">
        <!-- Breadcrumb -->
        <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 30px;">
          <a href="#/home">Home</a> &nbsp;/&nbsp; 
          <a href="#/shop">Shop</a> &nbsp;/&nbsp; 
          <a href="#/shop" onclick="app.setCategoryFilter('${product.category}')">${product.category}</a> &nbsp;/&nbsp; 
          <span style="color: var(--text-primary); font-weight: 500;">${product.name}</span>
        </div>

        <div class="product-details-grid">
          <!-- Left: Gallery -->
          <div class="gallery-container">
            <div class="gallery-main" id="details-main-gallery" onmousemove="app.zoomImage(event)" onmouseleave="app.resetZoomImage(event)">
              ${getProductImageHtml(product, "gallery-main-img")}
            </div>
            <div class="gallery-thumbs">
              <div class="gallery-thumb active" onclick="app.changeDetailImage('${product.photoUrl}', this)">
                <img src="${product.photoUrl}" alt="${product.name} Thumbnail 1" onerror="this.onerror=null; this.src='${product.image}'">
              </div>
              <div class="gallery-thumb" onclick="app.changeDetailImage('${product.image}', this)">
                <img src="${product.image}" alt="${product.name} Thumbnail 2">
              </div>
              <div class="gallery-thumb" onclick="app.changeDetailImage('https://images.unsplash.com/photo-1617224908583-a24d2fee0e44?auto=format&fit=crop&w=600&q=80', this)">
                <img src="https://images.unsplash.com/photo-1617224908583-a24d2fee0e44?auto=format&fit=crop&w=600&q=80" alt="${product.name} Brand Detail">
              </div>
            </div>
          </div>

          <!-- Right: Details Content -->
          <div class="details-content">
            <span class="product-category">${product.category}</span>
            <h1>${product.name}</h1>
            
            <div class="details-rating">
              <div class="details-rating-stars">
                ${getStarsHtml(product.rating)}
              </div>
              <span class="details-reviews-count">${product.rating.toFixed(1)} / 5.0 (${product.reviewsCount} customer reviews)</span>
            </div>

            <div class="details-price">
              $${product.price.toFixed(2)}
              ${isDiscounted ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>

            <p class="details-desc">${product.description}</p>

            <ul class="details-meta-list">
              ${product.shade ? `
                <li class="details-meta-item">
                  <span class="details-meta-label">Active Shade:</span>
                  <span class="details-meta-val">${product.shade}</span>
                </li>
              ` : ''}
              <li class="details-meta-item">
                <span class="details-meta-label">Stock Status:</span>
                <span class="details-meta-val" style="color: ${isOutOfStock ? 'var(--error-color)' : 'var(--success-color)'}; font-weight: 600;">
                  ${product.stock}
                </span>
              </li>
              <li class="details-meta-item">
                <span class="details-meta-label">Eco Packaging:</span>
                <span class="details-meta-val">100% Recyclable Glass / Bamboo Lid</span>
              </li>
            </ul>

            <div class="details-actions">
              <div class="details-quantity">
                <button onclick="app.updateDetailsQty(-1)" aria-label="Decrease quantity"><i class="fas fa-minus"></i></button>
                <span id="details-qty-val">1</span>
                <button onclick="app.updateDetailsQty(1)" aria-label="Increase quantity"><i class="fas fa-plus"></i></button>
              </div>

              <button class="btn btn-primary btn-details-add" onclick="app.addDetailsProductToCart(${product.id})" ${isOutOfStock ? 'disabled' : ''}>
                <i class="fas fa-shopping-bag"></i> Add To Cart
              </button>

              <button class="btn-details-wishlist ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist(${product.id}, event)" aria-label="Add to Wishlist">
                <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
              </button>
            </div>

            <div style="display: flex; gap: 16px;">
              <button class="btn btn-secondary" style="flex-grow: 1;" onclick="app.buyNowProduct(${product.id})" ${isOutOfStock ? 'disabled' : ''}>
                Buy It Now
              </button>
            </div>
          </div>
        </div>

        <!-- Tab Details (Description, Ingredients, Benefits) -->
        <div class="tabs-container">
          <nav class="tab-nav">
            <button class="tab-btn ${activeTab === 'desc' ? 'active' : ''}" onclick="app.setDetailsTab('desc')">Overview</button>
            <button class="tab-btn ${activeTab === 'ingr' ? 'active' : ''}" onclick="app.setDetailsTab('ingr')">Ingredients</button>
            <button class="tab-btn ${activeTab === 'bene' ? 'active' : ''}" onclick="app.setDetailsTab('bene')">Key Benefits</button>
          </nav>
          
          <div class="tab-pane ${activeTab === 'desc' ? 'active' : ''}">
            <p>${product.description}</p>
            <p style="margin-top: 15px;">All AJ Cosmetics products are hand-poured in small batches, ensuring premium quality control. Free from artificial fillers, parabens, and synthetic preservatives.</p>
          </div>

          <div class="tab-pane ${activeTab === 'ingr' ? 'active' : ''}">
            <p style="font-style: italic; margin-bottom: 15px;">Full Ingredients List:</p>
            <p style="letter-spacing: 0.5px; line-height: 1.8;">${product.ingredients}</p>
          </div>

          <div class="tab-pane ${activeTab === 'bene' ? 'active' : ''}">
            <p style="font-weight: 500; margin-bottom: 10px;">Why you will love this product:</p>
            <ul style="padding-left: 20px; line-height: 2;">
              ${product.benefits.split(',').map(b => `<li>${b.trim()}</li>`).join('')}
              <li>Suitable for sensitive skin conditions.</li>
              <li>Encased in signature UV-protective premium luxury glass.</li>
            </ul>
          </div>
        </div>

        <!-- Related Products Section -->
        <div class="section" style="border-top: 1px solid var(--border-color); margin-top: 60px;">
          <h2 class="section-title text-center">Related Masterpieces</h2>
          <p class="section-subtitle text-center">Complete your skin ritual</p>
          <div class="product-grid">
            ${relatedProducts.map(p => renderProductCard(p)).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

// Render About Us Page
function renderAbout() {
  return `
    <section class="section" style="padding-top: calc(var(--header-height) + 40px);">
      <div class="container">
        <div class="about-grid">
          <div class="about-img-box">
            <img src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80" alt="Cosmetic Jars Setup" class="about-img">
          </div>
          <div class="about-content">
            <span class="hero-tag">Our Legacy</span>
            <h2>We believe in organic, luxury beauty</h2>
            <p>AJ Cosmetics was founded in 2018 under a singular, uncompromising vision: to marry organic botanical sciences with high-performance, premium luxury aesthetics. We believe skincare and cosmetic rituals should be indulgent experiences that feed your skin rather than mask it.</p>
            <p>Every single one of our products is crafted from organic extracts, cold-pressed seed oils, and rich natural waxes. We eliminate all synthetic fillers, synthetic dyes, silicones, and parabens, replacing them with nourishing bio-actives that show structural skin improvements over time.</p>
            <a href="#/shop" class="btn btn-primary">Discover the Ritual</a>
          </div>
        </div>

        <!-- Values Section -->
        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon"><i class="fas fa-feather-alt"></i></div>
            <h3>Pure Formulas</h3>
            <p>Using premium plant ingredients sourced ethically from local cooperatives. Free of toxic synthetic agents.</p>
          </div>
          <div class="value-card">
            <div class="value-icon"><i class="fas fa-gem"></i></div>
            <h3>Luxury Standard</h3>
            <p>Signature aesthetic design packaging in heavy glass and brushed metal elements. Designed to look stunning on vanity mirrors.</p>
          </div>
          <div class="value-card">
            <div class="value-icon"><i class="fas fa-heart"></i></div>
            <h3>Ethical Sourcing</h3>
            <p>Every extract and raw ingredient is gathered sustainably, supporting fair-wage growers across the globe.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline Section -->
    <section class="timeline-section">
      <div class="container">
        <h2 class="section-title text-center">Our Timeline</h2>
        <p class="section-subtitle text-center">The Journey of AJ Cosmetics</p>
        
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-badge"></div>
            <div class="timeline-panel">
              <div class="timeline-year">2018</div>
              <h3>The Inception</h3>
              <p>AJ Cosmetics starts in a small lab with 3 organic lip formulas, focusing on high pigments without lead or chemical fillers.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-badge"></div>
            <div class="timeline-panel">
              <div class="timeline-year">2020</div>
              <h3>Pivoting to Skin Care</h3>
              <p>Expanding the catalog with natural hyaluronic moisturizers and Vitamin C serums, receiving organic skincare awards.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-badge"></div>
            <div class="timeline-panel">
              <div class="timeline-year">2023</div>
              <h3>Global Luxury Boutiques</h3>
              <p>Launching luxury brand kiosks in Paris, Milan, and New York. Introducing signature heavy ultraviolet glass containers.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-badge"></div>
            <div class="timeline-panel">
              <div class="timeline-year">2026</div>
              <h3>Carbon Negative Beauty</h3>
              <p>Redesigning all operations to offset carbon outputs, making AJ Cosmetics a certified sustainable pioneer in cosmetics.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Render Contact Us Page
function renderContact() {
  return `
    <section class="section" style="padding-top: calc(var(--header-height) + 40px);">
      <div class="container">
        <div class="text-center">
          <h1 class="section-title">Connect with Us</h1>
          <p class="section-subtitle">Reach our luxury support team or visit us</p>
        </div>

        <div class="contact-grid">
          <!-- Left Info Column -->
          <div class="contact-info-box">
            <div class="contact-info-item">
              <div class="contact-info-icon"><i class="fas fa-map-marker-alt"></i></div>
              <div class="contact-info-text">
                <h3>Our Headquarters</h3>
                <p>742 Luxury Avenue, Suite 100, New York, NY 10021</p>
              </div>
            </div>

            <div class="contact-info-item">
              <div class="contact-info-icon"><i class="fas fa-phone-alt"></i></div>
              <div class="contact-info-text">
                <h3>Concierge Phone</h3>
                <p>+1 (800) 555-0199 (Mon-Fri 9am - 6pm EST)</p>
              </div>
            </div>

            <div class="contact-info-item">
              <div class="contact-info-icon"><i class="fas fa-envelope"></i></div>
              <div class="contact-info-text">
                <h3>General & Press Inquiries</h3>
                <p>concierge@ajcosmetics.com</p>
              </div>
            </div>

            <div class="contact-info-item">
              <div class="contact-info-icon"><i class="fas fa-clock"></i></div>
              <div class="contact-info-text">
                <h3>Boutique Hours</h3>
                <p>Mon - Sat: 10:00 AM - 8:00 PM<br>Sunday: 11:00 AM - 6:00 PM</p>
              </div>
            </div>

            <!-- Stylized Maps Placeholder -->
            <div class="contact-map-placeholder">
              <div class="map-overlay">
                <i class="fas fa-compass"></i>
                <h3>Interactive Map</h3>
                <p>AJ Cosmetics Flagship Boutique - New York</p>
                <span style="font-size: 0.8rem; color: var(--accent-color); text-transform: uppercase; margin-top: 10px; font-weight: 600;">742 Luxury Avenue</span>
              </div>
            </div>
          </div>

          <!-- Right Form Column -->
          <div class="contact-form-box">
            <h3>Send a Message</h3>
            <form id="contact-form" onsubmit="app.handleContactSubmit(event)">
              <div class="form-group">
                <label for="contact-name" class="form-label">Full Name</label>
                <input type="text" id="contact-name" class="form-control" placeholder="Sophia Loren" required>
                <span class="form-error-msg">Please enter your name.</span>
              </div>

              <div class="form-group">
                <label for="contact-email" class="form-label">Email Address</label>
                <input type="email" id="contact-email" class="form-control" placeholder="sophia@example.com" required>
                <span class="form-error-msg">Please enter a valid email address.</span>
              </div>

              <div class="form-group">
                <label for="contact-phone" class="form-label">Phone Number (Optional)</label>
                <input type="tel" id="contact-phone" class="form-control" placeholder="+1 (555) 0123">
                <span class="form-error-msg">Please enter a valid phone number.</span>
              </div>

              <div class="form-group">
                <label for="contact-subject" class="form-label">Subject</label>
                <select id="contact-subject" class="form-control">
                  <option value="support">Customer Concierge Support</option>
                  <option value="partnership">Brand Partnerships</option>
                  <option value="press">Press & PR</option>
                  <option value="careers">Careers</option>
                </select>
              </div>

              <div class="form-group">
                <label for="contact-message" class="form-label">Message</label>
                <textarea id="contact-message" class="form-control" rows="5" placeholder="Share your inquiry or feedback..." required></textarea>
                <span class="form-error-msg">Please enter your message.</span>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Accordion Section -->
    <section class="faq-section">
      <div class="container">
        <h2 class="section-title text-center">Frequently Asked Questions</h2>
        <p class="section-subtitle text-center">Everything you need to know about our luxury cosmetics</p>
        
        <div class="faq-container">
          <div class="faq-item" onclick="app.toggleFaq(this)">
            <div class="faq-question">
              Are AJ Cosmetics products vegan?
              <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
              <div class="faq-answer-content">
                Yes! The majority of our products are 100% vegan. The only exception is our Rich Honey Nourishing Cream, which contains ethically sourced natural royal jelly and propolis extracts. Everything else is completely plant-derived and vegan-friendly.
              </div>
            </div>
          </div>

          <div class="faq-item" onclick="app.toggleFaq(this)">
            <div class="faq-question">
              Do you offer free shipping?
              <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
              <div class="faq-answer-content">
                Yes, we offer complimentary standard shipping on all global orders over $50. For orders under $50, a flat shipping fee of $5.95 is applied. Express 2-day delivery is available at checkout for $15.00.
              </div>
            </div>
          </div>

          <div class="faq-item" onclick="app.toggleFaq(this)">
            <div class="faq-question">
              What is your return and refund policy?
              <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
              <div class="faq-answer-content">
                We want you to love your ritual. If you are not completely satisfied, you may return any product within 30 days of purchase for a full refund or exchange. We even accept gently used products! Returns are free for all domestic orders.
              </div>
            </div>
          </div>

          <div class="faq-item" onclick="app.toggleFaq(this)">
            <div class="faq-question">
              Are your glass containers recyclable?
              <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
              <div class="faq-answer-content">
                Absolutely! Our containers are made from heavy ultraviolet glass, which protects raw botanical active ingredients from UV degradation. They are 100% recyclable, or you can repurpose them as luxurious flower vases or vanity storage organizers.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
