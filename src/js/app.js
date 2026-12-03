/**
 * Auren Living — Shared Core Application State & Interactions
 * Manages localStorage for Cart and Wishlist, Header Badges, Mobile Menu, Toasts, Search Overlay, Account Modal, and Inquiry Modals.
 */

(function() {
  'use strict';

  var CART_KEY = 'auren_cart_v1';
  var WISHLIST_KEY = 'auren_wishlist_v1';

  // --- Cart Operations ---
  window.getCart = function() {
    try {
      var data = localStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading cart from localStorage', e);
      return [];
    }
  };

  window.saveCart = function(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.updateHeaderBadges();
      window.dispatchEvent(new CustomEvent('auren:cartUpdated', { detail: { cart: cart } }));
    } catch (e) {
      console.error('Error saving cart', e);
    }
  };

  window.addToCart = function(productId, quantity, finish) {
    quantity = parseInt(quantity, 10) || 1;
    var product = window.getProductById ? window.getProductById(productId) : null;
    if (!product) return false;

    var cart = window.getCart();
    var selectedFinish = finish || (product.finishes && product.finishes[0]) || product.finish;

    var existingIndex = cart.findIndex(function(item) {
      return item.id === productId && item.finish === selectedFinish;
    });

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        finish: selectedFinish,
        quantity: quantity
      });
    }

    window.saveCart(cart);
    window.showToast('Added "' + product.name + '" to your Shopping Bag.', 'cart.html', 'View Bag');
    return true;
  };

  window.updateCartQuantity = function(productId, finish, newQty) {
    newQty = parseInt(newQty, 10);
    var cart = window.getCart();
    if (newQty <= 0) {
      cart = cart.filter(function(item) {
        return !(item.id === productId && item.finish === finish);
      });
    } else {
      for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId && cart[i].finish === finish) {
          cart[i].quantity = newQty;
          break;
        }
      }
    }
    window.saveCart(cart);
  };

  window.removeFromCart = function(productId, finish) {
    var cart = window.getCart();
    cart = cart.filter(function(item) {
      return !(item.id === productId && item.finish === finish);
    });
    window.saveCart(cart);
    window.showToast('Item removed from Shopping Bag.');
  };

  window.clearCart = function() {
    window.saveCart([]);
  };

  window.getCartCount = function() {
    var cart = window.getCart();
    return cart.reduce(function(sum, item) {
      return sum + (item.quantity || 1);
    }, 0);
  };

  window.getCartSubtotal = function() {
    var cart = window.getCart();
    return cart.reduce(function(sum, item) {
      return sum + (item.price * (item.quantity || 1));
    }, 0);
  };

  // --- Wishlist Operations ---
  window.getWishlist = function() {
    try {
      var data = localStorage.getItem(WISHLIST_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading wishlist', e);
      return [];
    }
  };

  window.saveWishlist = function(list) {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
      window.updateHeaderBadges();
      window.dispatchEvent(new CustomEvent('auren:wishlistUpdated', { detail: { wishlist: list } }));
    } catch (e) {
      console.error('Error saving wishlist', e);
    }
  };

  window.isInWishlist = function(productId) {
    var list = window.getWishlist();
    return list.indexOf(productId) > -1;
  };

  window.toggleWishlist = function(productId) {
    var product = window.getProductById ? window.getProductById(productId) : null;
    var name = product ? product.name : 'Piece';
    var list = window.getWishlist();
    var idx = list.indexOf(productId);

    if (idx > -1) {
      list.splice(idx, 1);
      window.saveWishlist(list);
      window.showToast('Removed from your Curated Wishlist.');
      return false;
    } else {
      list.push(productId);
      window.saveWishlist(list);
      window.showToast('Saved "' + name + '" to your Wishlist.', 'wishlist.html', 'View Saved');
      return true;
    }
  };

  window.removeFromWishlist = function(productId) {
    var list = window.getWishlist();
    var idx = list.indexOf(productId);
    if (idx > -1) {
      list.splice(idx, 1);
      window.saveWishlist(list);
      window.showToast('Piece removed from your Wishlist.');
    }
  };

  // --- Toast Notifications ---
  window.showToast = function(message, linkUrl, linkText) {
    var toast = document.getElementById('auren-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'auren-toast';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }

    var content = '<span>' + message + '</span>';
    if (linkUrl && linkText) {
      content += ' <a href="' + linkUrl + '">' + linkText + ' &rarr;</a>';
    }
    toast.innerHTML = content;
    toast.classList.add('show');

    if (window._toastTimeout) clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(function() {
      toast.classList.remove('show');
    }, 3800);
  };

  // --- Header Badges Update ---
  window.updateHeaderBadges = function() {
    var cartBadge = document.getElementById('header-cart-badge');
    var wishBadge = document.getElementById('header-wishlist-badge');
    var mobileCartBadge = document.getElementById('mobile-cart-badge');
    var mobileWishBadge = document.getElementById('mobile-wishlist-badge');

    var cartCount = window.getCartCount();
    var wishCount = window.getWishlist().length;

    if (cartBadge) {
      cartBadge.textContent = cartCount;
      if (cartCount > 0) {
        cartBadge.classList.remove('hidden');
      } else {
        cartBadge.classList.add('hidden');
      }
    }
    if (mobileCartBadge) {
      mobileCartBadge.textContent = cartCount;
    }

    if (wishBadge) {
      wishBadge.textContent = wishCount;
      if (wishCount > 0) {
        wishBadge.classList.remove('hidden');
      } else {
        wishBadge.classList.add('hidden');
      }
    }
    if (mobileWishBadge) {
      mobileWishBadge.textContent = wishCount;
    }
  };

  // --- Universal Header Scroll & Mobile Nav Setup ---
  function initHeaderAndNav() {
    var header = document.getElementById('site-header');
    if (header) {
      var isInnerPage = header.getAttribute('data-header-theme') === 'solid';
      if (isInnerPage) {
        header.classList.add('scrolled');
      } else {
        window.addEventListener('scroll', function() {
          if (window.scrollY > 40) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
        }, { passive: true });
      }
    }

    // Mobile Navigation Drawer Toggle
    var mobileNav = document.getElementById('mobile-nav');
    var mobileToggle = document.getElementById('mobile-toggle');
    if (mobileToggle && mobileNav) {
      mobileToggle.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
      });
    }

    // Dismiss mobile drawer when clicking on the drawer backdrop outside panel
    if (mobileNav) {
      mobileNav.addEventListener('click', function(e) {
        if (e.target === mobileNav) {
          window.closeMobileNav();
        }
      });
    }

    window.closeMobileNav = function() {
      if (mobileNav) {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      }
    };

    // Floating Back-to-Top Button
    var backToTopBtn = document.getElementById('floating-back-to-top');
    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.id = 'floating-back-to-top';
      backToTopBtn.className = 'floating-back-to-top';
      backToTopBtn.setAttribute('type', 'button');
      backToTopBtn.setAttribute('aria-label', 'Back to top of page');
      backToTopBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 15l-6-6-6 6"/></svg>';
      document.body.appendChild(backToTopBtn);
    }

    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    var scrollTimeout;
    window.addEventListener('scroll', function() {
      if (!scrollTimeout) {
        scrollTimeout = setTimeout(function() {
          scrollTimeout = null;
          if (window.scrollY > 350) {
            backToTopBtn.classList.add('visible');
          } else {
            backToTopBtn.classList.remove('visible');
          }
        }, 80);
      }
    }, { passive: true });

    // Keyboard Escape to close modals and drawers
    window.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        window.closeMobileNav();
        if (typeof window.closeProductQuickView === 'function') window.closeProductQuickView();
        if (typeof window.closeInquiryModal === 'function') window.closeInquiryModal();
        if (typeof window.closeSearchOverlay === 'function') window.closeSearchOverlay();
        if (typeof window.closeAccountModal === 'function') window.closeAccountModal();
      }
    });

    // Create and attach global Search and Account modals if they don't exist yet
    ensureGlobalModals();

    window.updateHeaderBadges();
  }

  // --- Global Search Overlay Component ---
  function ensureGlobalModals() {
    // 1. Search Overlay
    if (!document.getElementById('global-search-overlay')) {
      var searchOverlay = document.createElement('div');
      searchOverlay.id = 'global-search-overlay';
      searchOverlay.className = 'search-overlay';
      searchOverlay.setAttribute('role', 'dialog');
      searchOverlay.setAttribute('aria-modal', 'true');
      searchOverlay.innerHTML = [
        '<div class="search-overlay-box" onclick="event.stopPropagation()">',
        '  <div class="search-overlay-head">',
        '    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
        '    <input type="text" id="global-search-input" placeholder="Search furniture by silhouette, wood, travertine, or room..." autocomplete="off" />',
        '    <button type="button" class="search-overlay-close" onclick="closeSearchOverlay()" aria-label="Close search">&times;</button>',
        '  </div>',
        '  <div class="search-overlay-results" id="global-search-results">',
        '    <p style="font-size: 0.8rem; color: rgba(34,33,32,0.5); padding: 0.5rem 0;">Type to explore the Auren Living architectural furniture portfolio...</p>',
        '  </div>',
        '</div>'
      ].join('\n');

      searchOverlay.addEventListener('click', window.closeSearchOverlay);
      document.body.appendChild(searchOverlay);

      var searchInput = document.getElementById('global-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', function(e) {
          handleSearchInput(e.target.value);
        });
      }
    }

    // 2. Account & Trade Portal Modal
    if (!document.getElementById('global-account-modal')) {
      var accountModal = document.createElement('div');
      accountModal.id = 'global-account-modal';
      accountModal.className = 'modal-backdrop';
      accountModal.setAttribute('role', 'dialog');
      accountModal.setAttribute('aria-modal', 'true');
      accountModal.innerHTML = [
        '<div class="modal-sheet" onclick="event.stopPropagation()" style="max-width: 480px;">',
        '  <button type="button" class="modal-close-btn" onclick="closeAccountModal()" aria-label="Close modal">&times;</button>',
        '  <span class="eyebrow" style="margin-bottom: 0.35rem;">Client Access</span>',
        '  <h2 class="font-serif" style="font-size: 1.85rem; margin-bottom: 0.75rem;">Auren Client Portal</h2>',
        '  <div class="account-modal-tabs">',
        '    <button type="button" class="account-tab-btn active" id="tab-private-client" onclick="switchAccountTab(\'client\')">Private Client</button>',
        '    <button type="button" class="account-tab-btn" id="tab-trade-partner" onclick="switchAccountTab(\'trade\')">Trade & Architects</button>',
        '  </div>',
        '  <div id="account-client-panel">',
        '    <div class="demo-badge-banner" style="font-size: 0.75rem; margin-bottom: 1rem;">',
        '      <strong>Frontend Demo:</strong> Private client orders and wishlist synchronizations are stored in your active browser session.',
        '    </div>',
        '    <form onsubmit="handleAccountLogin(event, \'client\')">',
        '      <div class="form-group">',
        '        <label class="form-label" for="login-email">Email Address</label>',
        '        <input type="email" id="login-email" class="form-input" required placeholder="client@auren.com" value="client@auren.com" />',
        '      </div>',
        '      <div class="form-group">',
        '        <label class="form-label" for="login-pwd">Password</label>',
        '        <input type="password" id="login-pwd" class="form-input" required value="••••••••••••" />',
        '      </div>',
        '      <button type="submit" class="btn-dark" style="width: 100%; text-align: center; margin-top: 0.5rem;">Access Portfolio & Orders</button>',
        '    </form>',
        '  </div>',
        '  <div id="account-trade-panel" style="display: none;">',
        '    <div class="demo-badge-banner" style="font-size: 0.75rem; margin-bottom: 1rem;">',
        '      <strong>Interior Designers & Architects:</strong> Net-30 invoicing, trade discount schedules, and 3D CAD/BIM model downloads.',
        '    </div>',
        '    <form onsubmit="handleAccountLogin(event, \'trade\')">',
        '      <div class="form-group">',
        '        <label class="form-label" for="trade-company">Design Studio / Firm</label>',
        '        <input type="text" id="trade-company" class="form-input" required placeholder="Studio Studio Architects" />',
        '      </div>',
        '      <div class="form-group">',
        '        <label class="form-label" for="trade-email">Trade Email</label>',
        '        <input type="email" id="trade-email" class="form-input" required placeholder="design@studio.com" />',
        '      </div>',
        '      <button type="submit" class="btn-dark" style="width: 100%; text-align: center; margin-top: 0.5rem;">Request Trade Specifier Account</button>',
        '    </form>',
        '  </div>',
        '</div>'
      ].join('\n');

      accountModal.addEventListener('click', window.closeAccountModal);
      document.body.appendChild(accountModal);
    }

    // 3. Global Complimentary Material Swatches Modal (Replaces legacy inquiry)
    if (!document.getElementById('global-swatches-modal')) {
      var swatchesModal = document.createElement('div');
      swatchesModal.id = 'global-swatches-modal';
      swatchesModal.className = 'modal-backdrop';
      swatchesModal.setAttribute('role', 'dialog');
      swatchesModal.setAttribute('aria-modal', 'true');
      swatchesModal.innerHTML = [
        '<div class="modal-sheet" onclick="event.stopPropagation()" style="max-width: 600px;">',
        '  <button type="button" class="modal-close-btn" onclick="closeSwatchesModal()" aria-label="Close swatches modal">&times;</button>',
        '  <span class="eyebrow" style="margin-bottom: 0.35rem;">Complimentary Service</span>',
        '  <h2 class="font-serif" style="font-size: 1.85rem; margin-bottom: 0.4rem; color: var(--charcoal);">Order Material Swatches</h2>',
        '  <p style="font-size: 0.8rem; font-weight: 300; color: rgba(34,33,32,0.72); margin-bottom: 1.35rem; line-height: 1.55;">',
        '    Experience our tactile Italian bouclé, Belgian unbleached linen, full-grain aniline leather, and solid timber samples in your own home light. Complimentary 2-day priority delivery.',
        '  </p>',
        '  <div style="margin-bottom: 1.35rem;">',
        '    <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.65rem;">',
        '      <span class="form-label" style="margin-bottom: 0;">Select Sample Swatches</span>',
        '      <span id="swatch-counter-badge" style="font-size: 0.72rem; color: var(--bronze); font-weight: 500;">Select up to 5</span>',
        '    </div>',
        '    <div class="swatches-selection-grid" id="global-swatches-grid">',
        '      <!-- Swatches chips rendered by JS -->',
        '    </div>',
        '  </div>',
        '  <form id="global-swatches-form" onsubmit="handleSwatchesSubmit(event)">',
        '    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.85rem;">',
        '      <div class="form-group">',
        '        <label class="form-label" for="swatch-recipient-name">Full Name *</label>',
        '        <input type="text" id="swatch-recipient-name" required class="form-input" placeholder="e.g. Eleanor Vance" />',
        '      </div>',
        '      <div class="form-group">',
        '        <label class="form-label" for="swatch-recipient-email">Email Address *</label>',
        '        <input type="email" id="swatch-recipient-email" required class="form-input" placeholder="e.g. eleanor@vance.com" />',
        '      </div>',
        '    </div>',
        '    <div class="form-group">',
        '      <label class="form-label" for="swatch-recipient-address">Shipping Street Address *</label>',
        '      <input type="text" id="swatch-recipient-address" required class="form-input" placeholder="e.g. 142 Kensington Church Street" />',
        '    </div>',
        '    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 0.85rem;">',
        '      <div class="form-group">',
        '        <label class="form-label" for="swatch-recipient-city">City / Region *</label>',
        '        <input type="text" id="swatch-recipient-city" required class="form-input" placeholder="e.g. London / Milan / New York" />',
        '      </div>',
        '      <div class="form-group">',
        '        <label class="form-label" for="swatch-recipient-postal">Postal Code *</label>',
        '        <input type="text" id="swatch-recipient-postal" required class="form-input" placeholder="e.g. W8 4BH" />',
        '      </div>',
        '    </div>',
        '    <button type="submit" class="btn-dark" style="width: 100%; text-align: center; margin-top: 0.4rem; padding: 0.85rem;">',
        '      Request Complimentary Swatch Kit',
        '    </button>',
        '  </form>',
        '  <div id="global-swatches-success" style="display: none; padding: 2rem 0; text-align: center;">',
        '    <div style="width: 52px; height: 52px; border-radius: 50%; background: #FAF8F5; border: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; color: var(--bronze);">',
        '      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        '    </div>',
        '    <h3 class="font-serif" style="font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--charcoal);">Swatch Kit Confirmed</h3>',
        '    <p style="font-size: 0.82rem; font-weight: 300; color: rgba(34,33,32,0.75); line-height: 1.6; max-width: 440px; margin: 0 auto;">',
        '      Your curated material samples are being prepared by our atelier. Your complimentary kit will be dispatched via priority courier within 24 hours with tactile cards and finish care dossiers.',
        '    </p>',
        '    <button type="button" class="btn-dark" style="margin-top: 1.5rem;" onclick="closeSwatchesModal()">',
        '      Return to Collection',
        '    </button>',
        '  </div>',
        '</div>'
      ].join('\n');

      swatchesModal.addEventListener('click', window.closeSwatchesModal);
      document.body.appendChild(swatchesModal);
    }

    // 4. Global Furniture Quick-View In-Page Modal
    if (!document.getElementById('global-quickview-modal')) {
      var quickViewModal = document.createElement('div');
      quickViewModal.id = 'global-quickview-modal';
      quickViewModal.className = 'modal-backdrop';
      quickViewModal.setAttribute('role', 'dialog');
      quickViewModal.setAttribute('aria-modal', 'true');
      quickViewModal.innerHTML = '<div class="quickview-sheet" id="quickview-modal-sheet" onclick="event.stopPropagation()"></div>';
      quickViewModal.addEventListener('click', function(e) {
        if (e.target === quickViewModal) {
          window.closeProductQuickView();
        }
      });
      document.body.appendChild(quickViewModal);
    }
  }

  // --- Quick-View In-Page Modal Handlers ---
  var currentQuickViewProductId = null;
  var currentQuickViewFinish = null;
  var currentQuickViewQty = 1;

  window.openProductQuickView = function(productId, initialImage) {
    if (!productId) return;
    var product = window.getProductById ? window.getProductById(productId) : null;
    if (!product) {
      window.location.href = 'product.html?id=' + encodeURIComponent(productId);
      return;
    }

    ensureGlobalModals();
    var modal = document.getElementById('global-quickview-modal');
    var sheet = document.getElementById('quickview-modal-sheet');
    if (!modal || !sheet) return;

    currentQuickViewProductId = productId;
    currentQuickViewQty = 1;
    currentQuickViewFinish = (product.finishes && product.finishes.length > 0) ? product.finishes[0] : (product.finish || 'Standard');

    var allImages = [product.image];
    if (product.secondaryImages && Array.isArray(product.secondaryImages)) {
      product.secondaryImages.forEach(function(img) {
        if (allImages.indexOf(img) === -1) allImages.push(img);
      });
    }
    if (product.roomImages && Array.isArray(product.roomImages)) {
      product.roomImages.forEach(function(img) {
        if (allImages.indexOf(img) === -1) allImages.push(img);
      });
    }

    var activeImg = initialImage || product.image;
    var isSaved = window.isInWishlist(product.id);

    var finishesHtml = '';
    if (product.finishes && product.finishes.length > 0) {
      finishesHtml = [
        '<div style="margin-bottom: 1.25rem;">',
        '  <div class="quickview-finishes-title">Select Architectural Finish: <span id="quickview-active-finish-label" style="color: var(--charcoal); font-weight: 600;">' + currentQuickViewFinish + '</span></div>',
        '  <div class="quickview-finishes-list">'
      ].concat(product.finishes.map(function(f) {
        var isAct = f === currentQuickViewFinish;
        var safeF = f.replace(/'/g, "\\'");
        return '<button type="button" class="quickview-finish-chip ' + (isAct ? 'active' : '') + '" onclick="selectQuickViewFinish(\'' + safeF + '\')">' + f + '</button>';
      })).concat(['  </div>', '</div>']).join('\n');
    }

    var thumbsHtml = allImages.map(function(img, idx) {
      var isAct = img === activeImg;
      return '<button type="button" class="quickview-thumb-btn ' + (isAct ? 'active' : '') + '" onclick="setQuickViewMainImage(\'' + img + '\', this)" aria-label="View angle ' + (idx + 1) + '"><img src="' + img + '" alt="' + product.name + ' angle" /></button>';
    }).join('\n');

    sheet.innerHTML = [
      '<div class="quickview-mobile-handle" aria-hidden="true"></div>',
      '<button type="button" class="modal-close-btn" onclick="closeProductQuickView()" aria-label="Close product view">&times;</button>',
      '<div class="quickview-grid">',
      '  <div class="quickview-media-col">',
      '    <div class="quickview-main-image-wrap">',
      '      <img id="quickview-main-img" src="' + activeImg + '" alt="' + product.name + '" class="quickview-main-image" />',
      '    </div>',
      '    <div class="quickview-thumbnails-row">' + thumbsHtml + '</div>',
      '    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.68rem; letter-spacing: 0.08em; color: rgba(34,33,32,0.6); padding-top: 0.4rem; border-top: 1px solid var(--border-subtle);">',
      '      <span>Single-Origin Artisan Joinery</span>',
      '      <span>Complimentary White-Glove Installation</span>',
      '    </div>',
      '  </div>',
      '  <div class="quickview-content-col">',
      '    <div>',
      '      <span class="quickview-category-kicker">' + product.category + ' · ' + product.room + '</span>',
      '      <h2 class="quickview-title">' + product.name + '</h2>',
      '      <div class="quickview-price-badge">',
      '        <span class="quickview-price-val">' + (product.priceFormatted || window.formatMoney(product.price)) + '</span>',
      '        <span class="quickview-price-tag">' + (product.isNew ? 'New Release' : 'In Stock · Atelier Crafted') + '</span>',
      '      </div>',
      '      <p class="quickview-prose">' + product.description + '</p>',
      '      <div class="quickview-specs-box">',
      '        <div class="quickview-spec-row"><span class="quickview-spec-label">Materials</span><span class="quickview-spec-value">' + product.material + '</span></div>',
      '        <div class="quickview-spec-row"><span class="quickview-spec-label">Dimensions</span><span class="quickview-spec-value">' + product.dimensions + '</span></div>',
      '        <div class="quickview-spec-row"><span class="quickview-spec-label">Provenance</span><span class="quickview-spec-value">' + product.provenance + '</span></div>',
      '        <div class="quickview-spec-row"><span class="quickview-spec-label">Delivery</span><span class="quickview-spec-value">' + product.leadTime + '</span></div>',
      '      </div>',
      finishesHtml,
      '    </div>',
      '    <div class="quickview-actions-group">',
      '      <div class="quickview-cart-row">',
      '        <div class="quickview-qty-picker">',
      '          <button type="button" class="quickview-qty-btn" onclick="stepQuickViewQty(-1)" aria-label="Decrease quantity">&minus;</button>',
      '          <input type="text" id="quickview-qty-field" class="quickview-qty-input" value="1" readonly aria-label="Quantity" />',
      '          <button type="button" class="quickview-qty-btn" onclick="stepQuickViewQty(1)" aria-label="Increase quantity">&plus;</button>',
      '        </div>',
      '        <button type="button" class="quickview-btn-cart" onclick="submitQuickViewCart()">',
      '          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
      '          Add to Shopping Bag',
      '        </button>',
      '      </div>',
      '      <div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 0.5rem;">',
      '        <button type="button" class="quickview-btn-swatches" onclick="quickViewOrderSwatches()">Order Swatches & Samples</button>',
      '        <button type="button" class="quickview-btn-swatches" id="quickview-wishlist-btn" onclick="toggleQuickViewWishlist()">',
      (isSaved ? '♥ Saved' : '♡ Save Piece'),
      '        </button>',
      '      </div>',
      '      <a href="product.html?id=' + encodeURIComponent(product.id) + '" class="quickview-footer-link">',
      '        Explore Full Architectural Dossier & Complete Specifications &rarr;',
      '      </a>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');

    // Bind touch gestures on mobile for natural pull-down dismissal
    initMobileQuickViewTouch(sheet);

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  var touchStartY = 0;
  var touchCurrentY = 0;
  function initMobileQuickViewTouch(sheet) {
    if (!sheet || sheet._touchBound) return;
    sheet._touchBound = true;

    sheet.addEventListener('touchstart', function(e) {
      if (sheet.scrollTop <= 0) {
        touchStartY = e.touches[0].clientY;
        touchCurrentY = touchStartY;
      } else {
        touchStartY = 0;
      }
    }, { passive: true });

    sheet.addEventListener('touchmove', function(e) {
      if (touchStartY > 0 && sheet.scrollTop <= 0) {
        touchCurrentY = e.touches[0].clientY;
        var diff = touchCurrentY - touchStartY;
        if (diff > 0) {
          sheet.style.transform = 'translateY(' + Math.min(diff * 0.65, 160) + 'px)';
        }
      }
    }, { passive: true });

    sheet.addEventListener('touchend', function() {
      if (touchStartY > 0) {
        var diff = touchCurrentY - touchStartY;
        sheet.style.transform = '';
        if (diff > 80 && sheet.scrollTop <= 0) {
          window.closeProductQuickView();
        }
        touchStartY = 0;
        touchCurrentY = 0;
      }
    }, { passive: true });
  }

  window.closeProductQuickView = function() {
    var modal = document.getElementById('global-quickview-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      var sheet = document.getElementById('quickview-modal-sheet');
      if (sheet) sheet.style.transform = '';
    }
  };

  window.setQuickViewMainImage = function(imgSrc, btn) {
    var main = document.getElementById('quickview-main-img');
    if (main) {
      main.style.opacity = '0.5';
      setTimeout(function() {
        main.src = imgSrc;
        main.style.opacity = '1';
      }, 120);
    }
    if (btn) {
      var thumbs = document.querySelectorAll('.quickview-thumb-btn');
      thumbs.forEach(function(t) { t.classList.remove('active'); });
      btn.classList.add('active');
    }
  };

  window.selectQuickViewFinish = function(finishName) {
    currentQuickViewFinish = finishName;
    var lbl = document.getElementById('quickview-active-finish-label');
    if (lbl) lbl.textContent = finishName;
    var chips = document.querySelectorAll('.quickview-finish-chip');
    chips.forEach(function(chip) {
      chip.classList.toggle('active', chip.textContent.trim() === finishName);
    });
  };

  window.stepQuickViewQty = function(delta) {
    var field = document.getElementById('quickview-qty-field');
    var val = (parseInt(field ? field.value : 1, 10) || 1) + delta;
    if (val < 1) val = 1;
    if (val > 99) val = 99;
    currentQuickViewQty = val;
    if (field) field.value = val;
  };

  window.submitQuickViewCart = function() {
    if (!currentQuickViewProductId) return;
    var ok = window.addToCart(currentQuickViewProductId, currentQuickViewQty, currentQuickViewFinish);
    if (ok) {
      window.closeProductQuickView();
    }
  };

  window.quickViewOrderSwatches = function() {
    if (!currentQuickViewProductId) return;
    var product = window.getProductById ? window.getProductById(currentQuickViewProductId) : null;
    window.closeProductQuickView();
    window.openSwatchesModal(product ? product.material : null);
  };

  window.toggleQuickViewWishlist = function() {
    if (!currentQuickViewProductId) return;
    var isNowSaved = window.toggleWishlist(currentQuickViewProductId);
    var btn = document.getElementById('quickview-wishlist-btn');
    if (btn) {
      btn.textContent = isNowSaved ? '♥ Saved' : '♡ Save Piece';
    }
  };

  // --- Search Overlay Handlers ---
  window.openSearchOverlay = function() {
    var overlay = document.getElementById('global-search-overlay');
    if (overlay) {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      var input = document.getElementById('global-search-input');
      if (input) {
        input.value = '';
        input.focus();
        handleSearchInput('');
      }
    }
  };

  window.closeSearchOverlay = function() {
    var overlay = document.getElementById('global-search-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  function handleSearchInput(query) {
    var container = document.getElementById('global-search-results');
    if (!container || !window.AUREN_PRODUCTS) return;

    var q = query.trim().toLowerCase();
    if (!q) {
      container.innerHTML = '<p style="font-size: 0.8rem; color: rgba(34,33,32,0.5); padding: 0.5rem 0;">Type to search furniture by silhouette, wood, travertine, or room...</p>';
      return;
    }

    var matches = window.AUREN_PRODUCTS.filter(function(p) {
      return (
        p.name.toLowerCase().indexOf(q) > -1 ||
        p.category.toLowerCase().indexOf(q) > -1 ||
        p.room.toLowerCase().indexOf(q) > -1 ||
        p.material.toLowerCase().indexOf(q) > -1 ||
        p.description.toLowerCase().indexOf(q) > -1
      );
    });

    if (matches.length === 0) {
      container.innerHTML = '<p style="font-size: 0.85rem; color: rgba(34,33,32,0.6); padding: 1rem 0;">No furniture pieces found matching "' + query + '". <a href="shop.html" style="color: var(--bronze); text-decoration: underline;">Browse complete catalog &rarr;</a></p>';
      return;
    }

    var html = '<div class="search-results-grid">';
    matches.forEach(function(item) {
      html += [
        '<a href="product.html?id=' + item.id + '" class="search-result-row">',
        '  <img src="' + item.image + '" alt="' + item.name + '" class="search-result-thumb" />',
        '  <div class="search-result-info">',
        '    <span class="search-result-category">' + item.category + ' · ' + item.room + '</span>',
        '    <h4 class="search-result-name">' + item.name + '</h4>',
        '    <div class="search-result-price">' + item.priceFormatted + '</div>',
        '  </div>',
        '  <span style="font-size: 0.75rem; color: var(--bronze);">&rarr;</span>',
        '</a>'
      ].join('\n');
    });
    html += '</div>';
    container.innerHTML = html;
  }

  // --- Account Modal Handlers ---
  window.openAccountModal = function() {
    var modal = document.getElementById('global-account-modal');
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeAccountModal = function() {
    var modal = document.getElementById('global-account-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.switchAccountTab = function(tab) {
    var clientTab = document.getElementById('tab-private-client');
    var tradeTab = document.getElementById('tab-trade-partner');
    var clientPanel = document.getElementById('account-client-panel');
    var tradePanel = document.getElementById('account-trade-panel');

    if (tab === 'client') {
      if (clientTab) clientTab.classList.add('active');
      if (tradeTab) tradeTab.classList.remove('active');
      if (clientPanel) clientPanel.style.display = 'block';
      if (tradePanel) tradePanel.style.display = 'none';
    } else {
      if (clientTab) clientTab.classList.remove('active');
      if (tradeTab) tradeTab.classList.add('active');
      if (clientPanel) clientPanel.style.display = 'none';
      if (tradePanel) tradePanel.style.display = 'block';
    }
  };

  window.handleAccountLogin = function(e, type) {
    e.preventDefault();
    window.closeAccountModal();
    if (type === 'trade') {
      window.showToast('Trade specification application received. We will be in contact shortly.');
    } else {
      window.showToast('Signed into Private Client session.');
    }
  };

  // --- Complimentary Material Swatches Modal (Replaces Inquire Option) ---
  var AVAILABLE_SWATCHES = [
    { id: 'swatch-oat-boucle', name: 'Warm Oat Bouclé', category: 'Fabric', swatchColor: '#E6DFC8', desc: 'Italian heavy textured bouclé' },
    { id: 'swatch-natural-linen', name: 'Belgian Oatmeal Linen', category: 'Fabric', swatchColor: '#D8CFBE', desc: 'Pure unbleached flax weave' },
    { id: 'swatch-saddle-leather', name: 'Saddle Tan Aniline', category: 'Leather', swatchColor: '#9C582B', desc: 'Tuscan vegetable-tanned leather' },
    { id: 'swatch-smoked-oak', name: 'Smoked European Oak', category: 'Wood', swatchColor: '#3E322A', desc: 'Deep fumed Bavarian white oak' },
    { id: 'swatch-dark-walnut', name: 'Dark European Walnut', category: 'Wood', swatchColor: '#302621', desc: 'Hand-rubbed architectural timber' },
    { id: 'swatch-travertine', name: 'Honed Roman Travertine', category: 'Stone', swatchColor: '#E1D9CA', desc: 'Tivoli natural porous stone' },
    { id: 'swatch-white-oak', name: 'Nordic White Oak', category: 'Wood', swatchColor: '#CFC2B0', desc: 'Scandinavian blonde organic oak' },
    { id: 'swatch-charcoal-wool', name: 'Charcoal Wool Melange', category: 'Fabric', swatchColor: '#333230', desc: 'Dense architectural wool blend' }
  ];

  var selectedSwatchIds = ['swatch-oat-boucle', 'swatch-smoked-oak'];

  function updateSwatchGridUI() {
    var container = document.getElementById('global-swatches-grid');
    var badge = document.getElementById('swatch-counter-badge');
    if (!container) return;

    if (badge) {
      badge.textContent = selectedSwatchIds.length + ' of 5 selected';
      badge.style.color = selectedSwatchIds.length >= 5 ? 'var(--charcoal)' : 'var(--bronze)';
    }

    container.innerHTML = AVAILABLE_SWATCHES.map(function(swatch) {
      var isSelected = selectedSwatchIds.indexOf(swatch.id) > -1;
      return [
        '<div class="swatch-select-item ' + (isSelected ? 'active' : '') + '" onclick="toggleSwatchSelection(\'' + swatch.id + '\')">',
        '  <span class="swatch-color-pill" style="background-color: ' + swatch.swatchColor + ';"></span>',
        '  <div style="flex: 1; min-width: 0;">',
        '    <div style="font-size: 0.76rem; font-weight: 500; color: var(--charcoal); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">' + swatch.name + '</div>',
        '    <div style="font-size: 0.65rem; color: rgba(34,33,32,0.6);">' + swatch.category + ' · ' + swatch.desc + '</div>',
        '  </div>',
        '  <div class="swatch-check-indicator">' + (isSelected ? '✓' : '+') + '</div>',
        '</div>'
      ].join('');
    }).join('');
  }

  window.toggleSwatchSelection = function(swatchId) {
    var idx = selectedSwatchIds.indexOf(swatchId);
    if (idx > -1) {
      selectedSwatchIds.splice(idx, 1);
    } else {
      if (selectedSwatchIds.length >= 5) {
        window.showToast('You can select up to 5 complimentary swatches per kit.');
        return;
      }
      selectedSwatchIds.push(swatchId);
    }
    updateSwatchGridUI();
  };

  window.openSwatchesModal = function(pieceOrMaterial) {
    var modal = document.getElementById('global-swatches-modal');
    if (!modal) {
      ensureGlobalModals();
      modal = document.getElementById('global-swatches-modal');
    }

    // Preselect based on context if relevant
    if (pieceOrMaterial && typeof pieceOrMaterial === 'string') {
      var low = pieceOrMaterial.toLowerCase();
      AVAILABLE_SWATCHES.forEach(function(s) {
        if (low.indexOf(s.category.toLowerCase()) > -1 || low.indexOf(s.name.toLowerCase().split(' ')[0]) > -1) {
          if (selectedSwatchIds.indexOf(s.id) === -1 && selectedSwatchIds.length < 5) {
            selectedSwatchIds.push(s.id);
          }
        }
      });
    }

    var form = document.getElementById('global-swatches-form');
    var success = document.getElementById('global-swatches-success');
    if (form) form.style.display = 'block';
    if (success) success.style.display = 'none';

    updateSwatchGridUI();

    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeSwatchesModal = function() {
    var modal = document.getElementById('global-swatches-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.handleSwatchesSubmit = function(e) {
    e.preventDefault();
    if (selectedSwatchIds.length === 0) {
      window.showToast('Please select at least one material swatch sample.');
      return;
    }
    var form = document.getElementById('global-swatches-form');
    var success = document.getElementById('global-swatches-success');
    if (form) form.style.display = 'none';
    if (success) success.style.display = 'block';
    window.showToast('Complimentary swatch kit order confirmed.');
  };

  // Backwards compatibility aliases for existing buttons
  window.openInquiryModal = function(param) {
    window.openSwatchesModal(param);
  };

  window.closeInquiryModal = function() {
    window.closeSwatchesModal();
  };

  window.handleInquirySubmit = function(e) {
    window.handleSwatchesSubmit(e);
  };

  // --- FAQ Accordion Initializer ---
  window.initFaqAccordion = function() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function(item) {
      var btn = item.querySelector('.faq-question-btn');
      if (btn) {
        btn.addEventListener('click', function() {
          var isActive = item.classList.contains('active');
          // Close other items in the same group if desired, or toggle
          item.classList.toggle('active');
          btn.setAttribute('aria-expanded', !isActive);
        });
      }
    });

    // Category filter buttons
    var navBtns = document.querySelectorAll('.faq-nav-btn');
    navBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        navBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.getAttribute('data-target-cat');
        var groups = document.querySelectorAll('.faq-group-block');
        groups.forEach(function(g) {
          if (cat === 'all' || g.getAttribute('data-cat') === cat) {
            g.style.display = 'block';
          } else {
            g.style.display = 'none';
          }
        });
      });
    });
  };

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeaderAndNav);
  } else {
    initHeaderAndNav();
  }
})();
