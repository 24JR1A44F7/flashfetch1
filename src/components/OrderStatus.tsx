import { cn } from "@/lib/utils";
import { Check, Package, ShoppingCart, Truck } from "lucide-react";

type OrderStatusProps = {
  status: 'Placed' | 'Accepted' | 'Out for delivery' | 'Delivered' | 'Cancelled';
};

const statusSteps = [
  { name: 'Placed', icon: ShoppingCart },
  { name: 'Accepted', icon: Package },
  { name: 'Out for delivery', icon: Truck },
  { name: 'Delivered', icon: Check },
];

export function OrderStatus({ status }: OrderStatusProps) {
  const currentStatusIndex = statusSteps.findIndex(step => step.name === status);
  
  if (status === 'Cancelled') {
    return (
        <div className="p-4 text-center bg-destructive/10 text-destructive-foreground rounded-lg">
            <h3 className="font-bold text-lg text-destructive">Order Cancelled</h3>
        </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-start">
        {statusSteps.map((step, index) => {
          const isActive = index <= currentStatusIndex;
          const isCompleted = index < currentStatusIndex;
          
          return (
            <div key={step.name} className="flex-1 flex flex-col items-center relative">
                <div className={cn("absolute top-1/2 left-0 w-full h-1 -translate-y-1/2", index === 0 ? 'hidden' : '')}>
                    <div className={cn("h-full", isCompleted ? 'bg-primary' : 'bg-border')}></div>
                </div>
              <div className={cn(
                  "z-10 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-300",
                  isActive ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border text-muted-foreground"
                )}>
                <step.icon className="w-6 h-6" />
              </div>
              <p className={cn(
                  "mt-2 text-sm text-center font-medium",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}>
                {step.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
