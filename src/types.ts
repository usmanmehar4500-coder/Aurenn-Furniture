export type RoomType = 'all' | 'living-room' | 'dining-room' | 'bedroom' | 'home-office' | 'outdoor';

export type ProductCategory = 
  | 'all'
  | 'sofas' 
  | 'chairs' 
  | 'tables' 
  | 'beds' 
  | 'storage' 
  | 'office' 
  | 'outdoor';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  room: RoomType;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
  tagline: string;
  description: string;
  dimensions: {
    width: string;
    depth: string;
    height: string;
    seatHeight?: string;
    weight: string;
  };
  materials: string[];
  careInstructions: string[];
  colors: ProductColor[];
  images: string[];
  inStock: boolean;
  leadTime: string;
  featured?: boolean;
  reviews?: Review[];
}

export interface CartItem {
  id: string; // unique item id based on product.id + selected color
  product: Product;
  selectedColor: ProductColor;
  quantity: number;
}

export interface CategoryInfo {
  id: RoomType;
  title: string;
  subtitle: string;
  image: string;
  productCount: number;
  slug: string;
}

export interface CollectionInfo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  room: RoomType;
}

export type PageView = 
  | 'home' 
  | 'shop' 
  | 'product-detail' 
  | 'about' 
  | 'contact' 
  | 'cart' 
  | 'checkout' 
  | 'order-confirmation'
  | 'wishlist';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'error';
}
