'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function ProductCard({ product }: { product: Product }) {
  const { toast } = useToast();
  
  const handleAddToCart = () => {
    // This is a placeholder. In a real app, this would dispatch an action to add to cart.
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Card className="w-full max-w-sm overflow-hidden transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-0">
        <Link href={`/products/${product.slug}`}>
          <div className="relative">
            <Image
              alt={product.name}
              className="aspect-square w-full object-cover"
              height={600}
              src={product.images[0].url}
              data-ai-hint={product.images[0].hint}
              width={600}
            />
             <Badge variant="secondary" className="absolute top-3 left-3">{product.category}</Badge>
          </div>
        </Link>
        <div className="p-4 grid gap-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-lg leading-tight">
              <Link href={`/products/${product.slug}`}>{product.name}</Link>
            </h3>
             <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="font-semibold">{product.rating}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{product.store}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="font-bold text-xl">{formatCurrency(product.price)}</span>
            <Button size="icon" variant="outline" onClick={handleAddToCart} className="bg-accent text-accent-foreground hover:bg-accent/90 hover:text-accent-foreground border-0">
              <Plus className="h-5 w-5" />
              <span className="sr-only">Add to cart</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
