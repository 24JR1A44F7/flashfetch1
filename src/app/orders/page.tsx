import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { orders } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const getStatusVariant = (status: (typeof orders)[0]['status']) => {
  switch (status) {
    case 'Delivered':
      return 'secondary';
    case 'Out for delivery':
      return 'default';
    case 'Cancelled':
      return 'destructive';
    default:
      return 'outline';
  }
};

export default function OrdersPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <h1 className="text-3xl font-bold font-headline mb-6">My Orders</h1>
      <div className="grid gap-6">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="grid gap-1">
                <CardTitle>Order #{order.id}</CardTitle>
                <CardDescription>
                  {new Date(order.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                 <Badge variant={getStatusVariant(order.status)} className="text-sm">{order.status}</Badge>
                 <span className="font-bold text-lg">{formatCurrency(order.total)}</span>
              </div>
            </CardHeader>
            <CardContent>
                <div className="flex space-x-4 overflow-x-auto pb-4">
                {order.items.map((item, index) => (
                    <div key={index} className="flex-shrink-0">
                    <Image
                        alt={item.product.name}
                        className="rounded-md aspect-square object-cover"
                        height={80}
                        src={item.product.images[0].url}
                        data-ai-hint={item.product.images[0].hint}
                        width={80}
                    />
                    </div>
                ))}
                </div>
                <div className="mt-4 flex justify-end">
                    <Button asChild variant="outline">
                        <Link href={`/orders/${order.id}`}>View Details</Link>
                    </Button>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
