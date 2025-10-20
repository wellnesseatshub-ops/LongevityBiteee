import ProductCard from '../ProductCard';
import { products } from '@/lib/products';

export default function ProductCardExample() {
  return <ProductCard product={products[0]} />;
}
