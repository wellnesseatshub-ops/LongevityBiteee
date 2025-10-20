import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              About Us
            </Link>
          </div>
          <div>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
          </div>
          <div>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
          </div>
          <div>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Terms of Service
            </Link>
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
