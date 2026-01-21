
export enum Category {
  COFFEE = "Coffee & Espresso",
  TEA = "Tea & Others",
  BAKERY = "Bakery",
  SANDWICHES = "Sandwiches & Wraps",
  COMBOS = "Combo Meals",
  DESSERTS = "Desserts",
  SEASONAL = "Seasonal Specials"
}

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  size?: string;
  portion?: string;
  ingredients: string;
  price: number;
  notes: string;
  image?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  timestamp: number;
  customerName?: string;
}
