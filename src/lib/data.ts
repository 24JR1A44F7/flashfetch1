import type { Category, Product, CartItem, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(p => p.id === id) || { imageUrl: '', imageHint: '' };

export const categories: Category[] = [
  { id: '1', name: 'Groceries', ...findImage('category-groceries') },
  { id: '2', name: 'Clothes', ...findImage('category-clothes') },
  { id: '3', name: 'Essentials', ...findImage('category-essentials') },
  { id: '4', name: 'Electronics', ...findImage('category-electronics') },
];

export const products: Product[] = [
  {
    id: '1',
    slug: 'fresh-red-apple',
    name: 'Fresh Red Apple',
    description: 'Crisp and juicy red apples, perfect for a healthy snack.',
    price: 0.5,
    images: [
      { url: findImage('product-apple-1').imageUrl, hint: findImage('product-apple-1').imageHint },
      { url: findImage('product-apple-2').imageUrl, hint: findImage('product-apple-2').imageHint },
    ],
    category: 'Groceries',
    store: 'Local Grocers',
    rating: 4.5,
    reviewCount: 120,
  },
  {
    id: '2',
    slug: 'classic-white-t-shirt',
    name: 'Classic White T-Shirt',
    description: 'A 100% cotton classic white t-shirt. Soft, durable, and versatile.',
    price: 15.0,
    images: [
      { url: findImage('product-tshirt-1').imageUrl, hint: findImage('product-tshirt-1').imageHint },
      { url: findImage('product-tshirt-2').imageUrl, hint: findImage('product-tshirt-2').imageHint },
    ],
    category: 'Clothes',
    store: 'Style Hub',
    rating: 4.8,
    reviewCount: 250,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '3',
    slug: 'organic-whole-milk',
    name: 'Organic Whole Milk',
    description: 'Fresh, organic whole milk from grass-fed cows. 1 gallon.',
    price: 4.0,
    images: [{ url: findImage('product-milk-1').imageUrl, hint: findImage('product-milk-1').imageHint }],
    category: 'Groceries',
    store: 'Farm Fresh Dairy',
    rating: 4.9,
    reviewCount: 300,
  },
  {
    id: '4',
    slug: 'slim-fit-blue-jeans',
    name: 'Slim-Fit Blue Jeans',
    description: 'Modern slim-fit jeans made with stretch denim for ultimate comfort.',
    price: 45.0,
    images: [{ url: findImage('product-jeans-1').imageUrl, hint: findImage('product-jeans-1').imageHint }],
    category: 'Clothes',
    store: 'Denim Co.',
    rating: 4.6,
    reviewCount: 180,
    sizes: ['30x30', '32x32', '34x32', '36x34'],
  },
    {
    id: '5',
    slug: 'natural-oat-soap',
    name: 'Natural Oat Soap',
    description: 'Gentle and moisturizing soap bar with natural oats.',
    price: 3.0,
    images: [{ url: findImage('product-soap-1').imageUrl, hint: findImage('product-soap-1').imageHint }],
    category: 'Essentials',
    store: 'The Bath Shop',
    rating: 4.7,
    reviewCount: 95,
  },
  {
    id: '6',
    slug: 'noise-cancelling-headphones',
    name: 'Noise-Cancelling Headphones',
    description: 'Immerse yourself in music with these high-fidelity noise-cancelling headphones.',
    price: 199.99,
    images: [{ url: findImage('product-headphones-1').imageUrl, hint: findImage('product-headphones-1').imageHint }],
    category: 'Electronics',
    store: 'Tech World',
    rating: 4.9,
    reviewCount: 540,
  },
  {
    id: '7',
    slug: 'organic-bananas',
    name: 'Organic Bananas',
    description: 'A bunch of fresh, organic bananas, rich in potassium.',
    price: 1.99,
    images: [{ url: findImage('product-banana-1').imageUrl, hint: findImage('product-banana-1').imageHint }],
    category: 'Groceries',
    store: 'Local Grocers',
    rating: 4.6,
    reviewCount: 150,
  },
  {
    id: '8',
    slug: 'comfy-grey-hoodie',
    name: 'Comfy Grey Hoodie',
    description: 'Stay warm and stylish with this ultra-soft fleece hoodie.',
    price: 35.0,
    images: [{ url: findImage('product-hoodie-1').imageUrl, hint: findImage('product-hoodie-1').imageHint }],
    category: 'Clothes',
    store: 'Style Hub',
    rating: 4.8,
    reviewCount: 210,
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

export const cartItems: CartItem[] = [
  { product: products[1], quantity: 1, size: 'M' },
  { product: products[2], quantity: 2 },
];

export const orders: Order[] = [
  {
    id: 'FF123456',
    items: [
      { product: products[0], quantity: 5 },
      { product: products[2], quantity: 1 },
      { product: products[4], quantity: 2 },
    ],
    total: 10.5,
    status: 'Out for delivery',
    date: '2023-10-27T10:00:00Z',
    deliveryAddress: '123 Flash St, Speedville, 12345',
    estimatedDelivery: '2023-10-27T10:45:00Z',
  },
    {
    id: 'FF123457',
    items: [
      { product: products[1], quantity: 1, size: 'L' },
    ],
    total: 15.0,
    status: 'Delivered',
    date: '2023-10-26T18:00:00Z',
    deliveryAddress: '123 Flash St, Speedville, 12345',
    estimatedDelivery: '2023-10-26T18:30:00Z',
  },
];
