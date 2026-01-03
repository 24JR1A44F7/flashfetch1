'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cartItems } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';

export default function CartPage() {
  // This is mock data. In a real app, this would come from state management.
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <h1 className="text-3xl font-bold font-headline mb-6">Your Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-20">
            <p className="text-xl text-muted-foreground mb-4">Your cart is empty.</p>
            <Button asChild>
                <Link href="/">Start Shopping</Link>
            </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-[1fr_400px] gap-8">
          <div className="grid gap-6">
            {cartItems.map(({ product, quantity, size }) => (
              <Card key={product.id + (size || '')}>
                <CardContent className="p-4 flex gap-4 items-center">
                  <Image
                    alt={product.name}
                    className="rounded-md aspect-square object-cover"
                    height={100}
                    src={product.images[0].url}
                    data-ai-hint={product.images[0].hint}
                    width={100}
                  />
                  <div className="grid gap-1 flex-1">
                    <h3 className="font-semibold">{product.name}</h3>
                    {size && <p className="text-sm text-muted-foreground">Size: {size}</p>}
                    <p className="font-bold">{formatCurrency(product.price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="font-bold text-center w-8">{quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                   <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-5 w-5" />
                    </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="sticky top-24">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
