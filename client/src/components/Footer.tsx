import { Link } from 'wouter';
import { Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <div className="flex flex-col items-center gap-8 mb-8">
          <div className="flex items-center gap-3">
            <Youtube className="h-6 w-6 text-primary" />
            <a 
              href="https://www.youtube.com/@longevitybite" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-semibold hover:text-primary transition-colors"
            >
              @longevitybite
            </a>
          </div>
          <p className="text-sm text-muted-foreground text-center max-w-2xl">
            Subscribe to our YouTube channel for health tips, supplement reviews, and wellness insights
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="text-center">
            <Link href="/about">
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                About Us
              </span>
            </Link>
          </div>
          <div className="text-center">
            <Link href="/contact">
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                Contact
              </span>
            </Link>
          </div>
          <div className="text-center">
            <Link href="/privacy">
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                Privacy Policy
              </span>
            </Link>
          </div>
          <div className="text-center">
            <Link href="/terms">
              <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                Terms of Service
              </span>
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
