import heroImage from "@assets/envato-labs-image-edit - 2025-10-02T052309.346_1759371802915.png";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative h-screen w-full flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      data-testid="section-hero"
    >
      {/* Diagonal blue overlay */}
      <div 
        className="absolute inset-0 bg-primary"
        style={{
          clipPath: 'polygon(0 0, 65% 0, 50% 100%, 0 100%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-12 lg:px-16">
        <div className="max-w-2xl">
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight" data-testid="text-hero-title">
            Inventing Today.
            <br />
            Inspiring Tomorrow.
          </h1>
          <p className="text-white text-lg sm:text-xl mb-8 leading-relaxed max-w-xl" data-testid="text-hero-description">
            Learn problem-solving, prototyping, and product-launch skills directly from Kenya's leading innovator, Morris Mbetsa, and his team of professionals.
          </p>
        </div>
      </div>
    </section>
  );
}
