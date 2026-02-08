export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  flavors?: string[];
  servings?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedFlavor?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}
