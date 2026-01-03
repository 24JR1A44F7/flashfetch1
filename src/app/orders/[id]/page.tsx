import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { orders } from '@/lib/data';
import { OrderStatus } from '@/components/OrderStatus';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { MapPin } from 'lucide-react';

export default function OrderTrackingPage({ params }: { params: { id: string } }) {
  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    notFound();
  }
  
  const estimatedTime = new Date(order.estimatedDelivery).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold font-headline">Order #{order.id}</h1>
        <p className="text-lg">
          Estimated Delivery: <span className="font-bold text-primary">{estimatedTime}</span>
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Order Status</CardTitle>
        </CardHeader>
        <CardContent>
          <OrderStatus status={order.status} />
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                   <Image
                    alt={item.product.name}
                    className="rounded-md aspect-square object-cover"
                    height={64}
                    src={item.product.images[0].url}
                    data-ai-hint={item.product.images[0].hint}
                    width={64}
                  />
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-medium">{formatCurrency(item.product.price * item.quantity)}</p>
              </div>
            ))}
            <Separator />
             <div className="flex justify-between">
                <p>Subtotal</p>
                <p>{formatCurrency(order.total - 2.99)}</p>
             </div>
             <div className="flex justify-between">
                <p>Delivery Fee</p>
                <p>{formatCurrency(2.99)}</p>
             </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <p>Total</p>
              <p>{formatCurrency(order.total)}</p>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Delivery Information</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-muted-foreground mt-1" />
                        <div>
                            <p className="font-medium">Delivery Address</p>
                            <p className="text-muted-foreground">{order.deliveryAddress}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card className="aspect-video relative overflow-hidden">
                <Image src="https://picsum.photos/seed/map/600/400" alt="Map of delivery area" fill className="object-cover" data-ai-hint="map delivery" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <p className="text-white bg-black/50 px-4 py-2 rounded-lg">Live map tracking placeholder</p>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}
