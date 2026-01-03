export type Category = {
  id: string;
  name: string;
  image: string;
  imageHint: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: { url: string; hint: string }[];
  category: string;
  store: string;
  rating: number;
  reviewCount: number;
  sizes?: string[];
};

export type CartItem = {
  product: Product;
  quantity: number;
  size?: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Placed' | 'Accepted' | 'Out for delivery' | 'Delivered' | 'Cancelled';
  date: string;
  deliveryAddress: string;
  estimatedDelivery: string;
};
