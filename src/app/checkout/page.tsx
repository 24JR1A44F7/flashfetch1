import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { cartItems } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { CreditCard, Landmark, Truck } from 'lucide-react';

export default function CheckoutPage() {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = 2.99;
  const total = subtotal + deliveryFee;

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <h1 className="text-3xl font-bold font-headline mb-6">Checkout</h1>
      <div className="grid md:grid-cols-[1fr_400px] gap-8">
        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Address</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="address">Street Address</Label>
                <Input id="address" defaultValue="123 Flash St" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" defaultValue="Speedville" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" defaultValue="12345" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="cod" className="grid gap-4">
                <Label className="flex items-center gap-4 rounded-md border p-4 cursor-pointer hover:bg-secondary has-[[data-state=checked]]:border-primary">
                  <Truck className="h-6 w-6" />
                  <div className="grid gap-1">
                    <span className="font-medium">Cash on Delivery (COD)</span>
                    <p className="text-sm text-muted-foreground">Pay with cash when your order arrives.</p>
                  </div>
                  <RadioGroupItem value="cod" className="ml-auto" />
                </Label>
                <Label className="flex items-center gap-4 rounded-md border p-4 cursor-pointer hover:bg-secondary has-[[data-state=checked]]:border-primary">
                  <Landmark className="h-6 w-6" />
                  <div className="grid gap-1">
                    <span className="font-medium">Online Payment (UPI)</span>
                    <p className="text-sm text-muted-foreground">Pay with your favorite UPI app.</p>
                  </div>
                  <RadioGroupItem value="upi" className="ml-auto" />
                </Label>
                 <Label className="flex items-center gap-4 rounded-md border p-4 cursor-pointer hover:bg-secondary has-[[data-state=checked]]:border-primary">
                  <CreditCard className="h-6 w-6" />
                  <div className="grid gap-1">
                    <span className="font-medium">Credit/Debit Card</span>
                    <p className="text-sm text-muted-foreground">Pay with Visa, Mastercard, etc.</p>
                  </div>
                  <RadioGroupItem value="card" className="ml-auto" />
                </Label>
              </RadioGroup>
            </CardContent>
          </Card>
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
               <p className="text-xs text-muted-foreground">
                By placing this order, you agree to the FlashFetch Terms of Service and Privacy Policy.
              </p>
              <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
                  <Link href="/orders/FF123456">Place Order</Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
