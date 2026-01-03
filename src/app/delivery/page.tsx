import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import { Button } from "@/components/ui/button"
  import { orders } from "@/lib/data"
  import { Check, Truck } from "lucide-react"
import Link from "next/link"
  
  export default function DeliveryPartnerPage() {
    const assignedOrders = orders.filter(o => o.status === 'Accepted' || o.status === 'Out for delivery').slice(0,3);
  
    return (
      <div className="min-h-screen bg-secondary">
          <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
            <div className="flex items-center gap-2 text-lg font-semibold md:text-base">
                <Truck className="h-6 w-6 text-primary" />
                <span className="font-headline">FlashFetch Delivery</span>
            </div>
            <div className="ml-auto">
                <Link href="/">
                    <Button variant="outline">
                        Back to App
                    </Button>
                </Link>
            </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <h1 className="text-2xl font-bold font-headline">Assigned Deliveries</h1>
          <div className="grid gap-6">
            {assignedOrders.length > 0 ? assignedOrders.map(order => (
              <Card key={order.id}>
                <CardHeader>
                  <CardTitle>Order #{order.id}</CardTitle>
                  <CardDescription>
                    To: {order.deliveryAddress}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">Items:</p>
                    <ul className="list-disc list-inside text-muted-foreground">
                      {order.items.map(item => (
                        <li key={item.product.id}>{item.quantity}x {item.product.name}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    {order.status === 'Accepted' && (
                      <Button className="flex-1 sm:flex-none">
                        <Truck className="mr-2 h-4 w-4" /> Picked Up
                      </Button>
                    )}
                    {order.status === 'Out for delivery' && (
                      <Button className="flex-1 sm:flex-none bg-accent hover:bg-accent/90">
                        <Check className="mr-2 h-4 w-4" /> Mark as Delivered
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )) : (
                <Card>
                    <CardContent className="py-20 text-center">
                        <p className="text-xl text-muted-foreground">No active deliveries assigned.</p>
                    </CardContent>
                </Card>
            )}
          </div>
        </main>
      </div>
    )
  }
  