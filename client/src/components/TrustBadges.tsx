import { Card } from '@/components/ui/card';
import { Shield, Leaf, FlaskConical, Award } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    {
      icon: FlaskConical,
      title: 'Science-Backed',
      description: 'Formulated with research-proven ingredients'
    },
    {
      icon: Leaf,
      title: 'Natural Ingredients',
      description: 'Pure, natural formulas you can trust'
    },
    {
      icon: Shield,
      title: 'Quality Tested',
      description: 'Rigorous testing for safety and purity'
    },
    {
      icon: Award,
      title: 'Doctor Formulated',
      description: 'Created by health professionals'
    }
  ];

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <Card key={index} className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <badge.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="font-semibold mb-2">{badge.title}</h3>
              <p className="text-sm text-muted-foreground">{badge.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
