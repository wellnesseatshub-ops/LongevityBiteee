import { Card } from '@/components/ui/card';
import { Youtube, Heart, Shield, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-muted-foreground">
            Your trusted source for health and wellness information
          </p>
        </div>

        <Card className="p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We are passionate about helping people discover natural solutions for their health and wellness journey. Through our research and partnerships, we identify high-quality supplements that have the potential to make a real difference in people's lives.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our goal is to provide honest, well-researched information about health supplements, empowering you to make informed decisions about your wellness.
          </p>
        </Card>

        <Card className="p-8 mb-8 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Youtube className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Our YouTube Channel</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Join our growing community on YouTube where we share in-depth supplement reviews, health tips, wellness insights, and honest product evaluations. We believe in transparency and provide our genuine opinions to help you navigate the world of health supplements.
          </p>
          <a 
            href="https://www.youtube.com/@longevitybite" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            <Youtube className="h-5 w-5" />
            Subscribe to @longevitybite
          </a>
        </Card>

        <Card className="p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Our Commitment</h2>
          </div>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span><strong className="text-foreground">Transparency:</strong> We clearly disclose our affiliate relationships and only recommend products we've thoroughly researched.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span><strong className="text-foreground">Research-Based:</strong> We review scientific studies, ingredient research, and user feedback before featuring any product.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span><strong className="text-foreground">Honest Reviews:</strong> We provide balanced information, including both benefits and potential considerations.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <span><strong className="text-foreground">Community First:</strong> Your health and trust are our top priorities.</span>
            </li>
          </ul>
        </Card>

        <Card className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Join Our Community</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We're building a community of health-conscious individuals who believe in natural wellness solutions. Whether you're just starting your health journey or looking to optimize your current routine, we're here to support you with valuable information and honest recommendations.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Connect with us on YouTube for regular updates, supplement reviews, health tips, and to join discussions with like-minded individuals pursuing better health.
          </p>
        </Card>
      </div>
    </div>
  );
}
