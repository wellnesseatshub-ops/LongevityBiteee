import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Youtube, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Message Received!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });
    
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground">
            We'd love to hear from you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Youtube className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-bold">YouTube Channel</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              Follow us on YouTube for health tips, supplement reviews, and wellness content.
            </p>
            <a 
              href="https://www.youtube.com/@longevitybite" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              <Youtube className="h-5 w-5" />
              @longevitybite
            </a>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-bold">General Inquiries</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              Have questions about our product recommendations or need more information? Use the contact form below.
            </p>
            <p className="text-sm text-muted-foreground">
              We typically respond within 24-48 hours.
            </p>
          </Card>
        </div>

        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-email"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                placeholder="How can we help you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                data-testid="input-message"
              />
            </div>

            <Button type="submit" size="lg" data-testid="button-submit">
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
          </form>
        </Card>

        <Card className="p-6 mt-8 bg-muted/50">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> For product-specific questions or concerns, please visit the official website of the respective supplement. We are an independent review platform and do not manufacture or directly sell these products.
          </p>
        </Card>
      </div>
    </div>
  );
}
