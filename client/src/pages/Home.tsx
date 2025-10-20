import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <Hero />
      
      <section id="products" className="py-12 md:py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <Card className="p-6 mb-12 bg-muted/50 border-l-4 border-l-primary">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <strong className="text-foreground">Affiliate Disclosure:</strong> We are promoting these products as affiliates and may earn a commission from purchases made through the links on this page. This helps support our content creation at no additional cost to you. We only recommend products we believe may provide value.
              </div>
            </div>
          </Card>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Premium Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully curated collection of natural supplements, each designed to support specific aspects of your health and wellness.
            </p>
          </div>

          <div className="space-y-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
