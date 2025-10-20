import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import type { Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate">
      <div className="grid md:grid-cols-5 gap-6 p-6">
        <div className="md:col-span-3 flex flex-col justify-center gap-4">
          <Badge className="w-fit text-xs uppercase" variant="secondary" data-testid={`badge-category-${product.id}`}>
            {product.category}
          </Badge>
          <div>
            <h3 className="text-2xl font-bold mb-2" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
            <p className="text-lg font-medium text-primary mb-3">
              {product.tagline}
            </p>
            <p className="text-muted-foreground">
              {product.description}
            </p>
          </div>
          <Link href={`/product/${product.slug}`}>
            <Button variant="outline" data-testid={`button-learn-more-${product.id}`}>
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        <div className="md:col-span-2 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full max-w-[250px] h-auto object-contain"
            data-testid={`img-product-${product.id}`}
          />
        </div>
      </div>
    </Card>
  );
}
