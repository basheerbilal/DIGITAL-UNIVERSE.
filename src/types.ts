export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isFlashSale?: boolean;
  specs?: { [key: string]: string };
  rating: number;
  reviews: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export type CartItem = {
  product: Product;
  quantity: number;
};

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: any; // Firestore Timestamp
}

export interface Address {
  id: string;
  type: 'Home' | 'Work';
  fullName: string;
  phoneNumber: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
  lat?: number;
  lng?: number;
}

export interface Order {
  id: string;
  userId: string;
  createdAt: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  shippingAddress: Address;
}
