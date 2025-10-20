import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import TrustBadges from '@/components/TrustBadges';
import { products } from '@/lib/products';

export default function Home() {
  return (
    <div>
      <Hero />
      <TrustBadges />
      
      <section id="products" className="py-12 md:py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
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
