export default function Hero() {
  return (
    <section className="relative py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-4">
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">
              Premium Health Solutions
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Transform Your Health with{' '}
            <span className="text-primary">Premium Supplements</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Discover our collection of scientifically-backed, natural supplements designed to support your wellness journey. From weight loss to brain health, we have solutions for every aspect of your well-being.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
