export type View = 'home' | 'menu' | 'categories' | 'deals' | 'restaurants' | 'cart' | 'checkout' | 'success' | 'tracking' | 'login' | 'signup' | 'dashboard' | 'orders' | 'wishlist' | 'about' | 'contact' | 'faq' | 'blog';

export interface FoodItem {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  rating: number;
  category: string;
  image: string;
  description: string;
  prepTime: string;
  calories: string;
  isVeg: boolean;
  spicyLevel: 0 | 1 | 2 | 3;
  restaurant: string;
  reviews: Review[];
  ingredients: string[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Order placed' | 'Restaurant accepted' | 'Food preparing' | 'Rider picked up' | 'Out for delivery' | 'Delivered';
  timestamp: number;
  address: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}
