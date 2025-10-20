import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">H</span>
              </div>
              <span className="font-bold text-xl">HealthSupps</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium natural supplements for your wellness journey.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#products" className="text-muted-foreground hover:text-foreground">All Products</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Weight Loss</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Men's Health</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Women's Health</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t">
          <p className="text-sm text-muted-foreground text-center">
            © 2025 HealthSupps. All rights reserved. These statements have not been evaluated by the FDA.
          </p>
        </div>
      </div>
    </footer>
  );
}
