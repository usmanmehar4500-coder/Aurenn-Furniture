import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ProductColor, PageView, ToastMessage, RoomType } from '../types';
import { PRODUCTS } from '../data/products';

interface ShopContextType {
  // Navigation & Routing
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  selectedProduct: Product | null;
  openProductDetail: (product: Product) => void;
  selectedRoomFilter: RoomType;
  setSelectedRoomFilter: (room: RoomType) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color?: ProductColor, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  freeShippingThreshold: number;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Modals & UI
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  quoteModalProduct: Product | null;
  setQuoteModalProduct: (product: Product | null) => void;
  openQuoteModal: (product: Product) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Navigation helpers
  navigateToShopWithFilter: (room: RoomType) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<PageView>(() => {
    // Read hash if available for deep link navigation
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    if (['home', 'shop', 'about', 'contact', 'cart', 'checkout', 'wishlist'].includes(hash)) {
      return hash as PageView;
    }
    return 'home';
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() => {
    // Check if url hash matches product
    const hash = window.location.hash;
    if (hash.startsWith('#/product/')) {
      const slug = hash.replace('#/product/', '');
      const found = PRODUCTS.find(p => p.slug === slug);
      return found || PRODUCTS[0];
    }
    return PRODUCTS[0];
  });

  const [selectedRoomFilter, setSelectedRoomFilter] = useState<RoomType>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quoteModalProduct, setQuoteModalProduct] = useState<Product | null>(null);

  const openQuoteModal = (product: Product) => {
    setQuoteModalProduct(product);
  };

  // Cart with localStorage persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('auren_living_cart') || localStorage.getItem('stylish_furniture_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist with localStorage persistence
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('auren_living_wishlist') || localStorage.getItem('stylish_furniture_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('auren_living_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('auren_living_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Sync hash with current page for friendly URLs
  const setCurrentPage = (page: PageView) => {
    setCurrentPageState(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPageState('product-detail');
    window.location.hash = `#/product/${product.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToShopWithFilter = (room: RoomType) => {
    setSelectedRoomFilter(room);
    setCurrentPage('shop');
  };

  const showToast = (title: string, description?: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 4);
    const newToast: ToastMessage = { id, title, description, type };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      dismissToast(id);
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToCart = (product: Product, color?: ProductColor, quantity: number = 1) => {
    const activeColor = color || product.colors[0];
    const itemId = `${product.id}-${activeColor.name.replace(/\s+/g, '-').toLowerCase()}`;

    setCart(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: itemId, product, selectedColor: activeColor, quantity }];
    });

    showToast(`Added to Inquiry Portfolio`, `${product.name} (${activeColor.name})`, 'success');
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
    showToast('Removed from Inquiry Portfolio', undefined, 'info');
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const isSaved = prev.includes(productId);
      const product = PRODUCTS.find(p => p.id === productId);
      if (isSaved) {
        showToast('Removed from Wishlist', product?.name, 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to Wishlist', product?.name, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 0;

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedProduct,
        openProductDetail,
        selectedRoomFilter,
        setSelectedRoomFilter,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        freeShippingThreshold,
        wishlist,
        toggleWishlist,
        isInWishlist,
        searchOpen,
        setSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        quoteModalProduct,
        setQuoteModalProduct,
        openQuoteModal,
        toasts,
        showToast,
        dismissToast,
        navigateToShopWithFilter,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
