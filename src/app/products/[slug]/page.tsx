'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, Plus, Minus, Heart } from 'lucide-react';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const { toast } = useToast();
  const product = products.find((p) => p.slug === params.slug);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes ? product.sizes[0] : undefined);

  if (!product) {
    notFound();
  }
  
  const handleAddToCart = () => {
    toast({
      title: "Added to cart!",
      description: `${quantity} x ${product.name} ${selectedSize ? `(Size: ${selectedSize})` : ''} has been added.`,
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="grid gap-4">
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((image, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <Image
                        alt={`${product.name} image ${index + 1}`}
                        className="aspect-square object-cover w-full"
                        height={600}
                        src={image.url}
                        data-ai-hint={image.hint}
                        width={600}
                      />
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
        <div className="grid gap-4 md:gap-6">
          <div className="grid gap-2">
            <h1 className="font-bold font-headline text-3xl lg:text-4xl">{product.name}</h1>
            <p className="text-sm text-muted-foreground">From {product.store}</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-accent fill-accent' : 'text-muted-foreground'}`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground text-sm">({product.reviewCount} reviews)</span>
            </div>
          </div>
          
          <p className="text-2xl lg:text-3xl font-bold">{formatCurrency(product.price)}</p>

          <Separator />
          
          <div className="grid gap-4">
            <p className="text-muted-foreground">{product.description}</p>
          </div>
          
          {product.sizes && (
            <div className="grid gap-2">
              <Label htmlFor="size" className="text-base font-medium">Size</Label>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                   <Button
                    key={size}
                    variant={selectedSize === size ? 'default' : 'outline'}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          <div className="grid gap-2">
            <Label htmlFor="quantity" className="text-base font-medium">Quantity</Label>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="font-bold text-lg w-12 text-center">{quantity}</span>
              <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Separator />

          <div className="flex flex-col sm:flex-row gap-2">
            <Button size="lg" className="flex-1 bg-accent hover:bg-accent/90" onClick={handleAddToCart}>Add to Cart</Button>
            <Button size="lg" variant="outline">
              <Heart className="mr-2 h-4 w-4" />
              Wishlist
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label({ children, ...props }: React.LabelHTMLAttributes<HTMLLabelElement> & { children: React.ReactNode }) {
  return <label {...props}>{children}</label>;
}
