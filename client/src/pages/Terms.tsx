import { Card } from '@/components/ui/card';

export default function Terms() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: October 20, 2025</p>
        </div>

        <div className="space-y-8">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing this website, you agree to be bound by these Terms of Service and our Privacy Policy. If you disagree with any part of these terms, please do not use our website. This website is operated in conjunction with our YouTube channel @longevitybite.
            </p>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h2 className="text-2xl font-bold mb-4">Affiliate Relationship Disclosure</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This website contains affiliate links to various health supplement products. When you click on these links or make a purchase through them, we may receive a commission at no additional cost to you. This is a standard practice that helps support our YouTube channel (@longevitybite) and allows us to continue creating valuable health and wellness content.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We are transparent about these relationships and only recommend products we have researched and believe may provide value to our audience. Our affiliate relationships do not influence our honest reviews and recommendations.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Disclaimer of Medical Advice</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">IMPORTANT:</strong> The information provided on this website is for educational and informational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment.
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Always seek the advice of your physician or qualified healthcare provider with any questions about a medical condition</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Never disregard professional medical advice or delay seeking it because of information on this website</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>If you think you may have a medical emergency, call your doctor or emergency services immediately</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>The products featured on this site are dietary supplements, not medications</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Product Information Accuracy</h2>
            <p className="text-muted-foreground leading-relaxed">
              While we strive to provide accurate and up-to-date information about the products we review, we make no warranties about the completeness, reliability, or accuracy of this information. Product formulations, ingredients, and availability may change. Always verify current product information on the manufacturer's official website before making a purchase decision.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">FDA Disclaimer</h2>
            <p className="text-muted-foreground leading-relaxed">
              The statements made about specific products on this website have not been evaluated by the Food and Drug Administration (FDA). These products are not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">No Guarantees of Results</h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not guarantee that you will achieve any specific results from using the products featured on this website. Results vary based on individual factors including age, health status, lifestyle, genetics, and adherence to product instructions. Testimonials and reviews represent individual experiences and do not guarantee similar outcomes.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Third-Party Links</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website contains links to third-party websites that are not operated by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services. By clicking on affiliate links, you acknowledge and agree that we shall not be responsible or liable for any damage or loss caused by your use of linked websites.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              The content on this website, including text, graphics, logos, and images related to our YouTube channel (@longevitybite), is our property or used with permission. You may not reproduce, distribute, or transmit any content without our express written permission. Product images and trademarks belong to their respective owners.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">User Conduct</h2>
            <p className="text-muted-foreground mb-4">You agree not to:</p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Use the website for any unlawful purpose</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Attempt to interfere with the proper functioning of the website</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Use any automated system to access the website</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Transmit any viruses, malware, or harmful code</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use this website or any products purchased through affiliate links. We do not manufacture, distribute, or directly sell any of the products featured on this site.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
            <p className="text-muted-foreground leading-relaxed">
              You agree to indemnify and hold us harmless from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from your use of this website, violation of these Terms of Service, or violation of any rights of another party.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to this website. Your continued use of the website after any changes constitutes acceptance of the new terms. We recommend reviewing these terms periodically.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms of Service shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles. Any disputes arising from these terms or your use of the website shall be resolved through binding arbitration.
            </p>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <p className="text-muted-foreground">
              If you have any questions about these Terms of Service, please contact us through our contact form or connect with us on YouTube{' '}
              <a 
                href="https://www.youtube.com/@longevitybite" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                @longevitybite
              </a>.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
