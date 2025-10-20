import { useRoute } from 'wouter';
import { getProductBySlug } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowLeft, ExternalLink, AlertCircle } from 'lucide-react';
import { Link } from 'wouter';
import NotFound from './not-found';

export default function ProductDetail() {
  const [, params] = useRoute('/product/:slug');
  const product = params?.slug ? getProductBySlug(params.slug) : undefined;

  if (!product) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </Link>

        <Card className="p-6 mb-8 bg-muted/50 border-l-4 border-l-primary">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <strong className="text-foreground">Affiliate Disclosure:</strong> This page contains affiliate links. We may earn a commission if you make a purchase through these links at no additional cost to you. We only recommend products we believe may provide value.
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="flex items-center justify-center">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full max-w-md h-auto object-contain"
              data-testid="img-product-detail"
            />
          </div>

          <div className="flex flex-col justify-center gap-6">
            <div>
              <Badge className="mb-4" variant="secondary" data-testid="badge-category">
                {product.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="text-xl md:text-2xl text-primary font-medium mb-6">
                {product.tagline}
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                {product.description}
              </p>
            </div>

            <div>
              <Button size="lg" data-testid="button-visit-website">
                <ExternalLink className="mr-2 h-5 w-5" />
                Visit Official Website
              </Button>
            </div>
          </div>
        </div>

        <Card className="p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Key Benefits</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {product.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3" data-testid={`benefit-${index}`}>
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-muted-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-8 bg-muted/50">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">Why Choose {product.name}?</h2>
            <p className="text-muted-foreground mb-6">
              Our {product.name} supplement is crafted with the highest quality standards, using scientifically-backed ingredients to deliver real results. Each batch is tested for purity and potency to ensure you receive a premium product every time.
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                100% natural ingredients
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                Third-party tested for quality
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" />
                Made in FDA-registered facilities
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
