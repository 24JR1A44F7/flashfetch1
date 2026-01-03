import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/ProductCard';
import { categories, products } from '@/lib/data';
import {PlaceHolderImages} from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero");

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full pt-4 md:pt-8 lg:pt-12">
          <div className="px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] font-headline">
                  Groceries, Clothes & More, Delivered in a{' '}
                  <span className="text-primary inline-flex items-center">
                    Flash <Zap className="ml-2 h-8 w-8" />
                  </span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Your favorite local stores, now faster than ever. Get what you need, when you need it.
                </p>
                <div className="space-x-4">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="#categories">Shop Now</Link>
                  </Button>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-start space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Shop by Category</h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Find everything you need from our wide selection.
                </p>
            </div>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-12">
              {categories.map((category) => (
                <Link href="#" key={category.id}>
                  <Card className="overflow-hidden transition-all hover:scale-105 hover:shadow-lg">
                    <CardContent className="p-0">
                      <Image
                        alt={category.name}
                        className="aspect-square w-full object-cover"
                        height="400"
                        src={category.imageUrl}
                        data-ai-hint={category.imageHint}
                        width="400"
                      />
                      <div className="p-4">
                        <h3 className="text-lg font-bold">{category.name}</h3>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                Featured Products
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Top picks from your favorite local stores, ready for speedy delivery.
              </p>
            </div>
            <div className="w-full max-w-6xl">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.slice(0, 4).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
             <div className="flex justify-center mt-8">
                <Button variant="outline" asChild>
                    <Link href="#">
                        View All Products <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
