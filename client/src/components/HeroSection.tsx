import heroImage from "@assets/sss_1759573416818.png";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative h-[600px] lg:h-[700px] w-full flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      data-testid="section-hero"
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-12 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-white text-sm sm:text-base mb-4 font-medium tracking-wide" data-testid="text-hero-subtitle">
            The Best Innovation Training Program
          </p>
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight" style={{ fontFamily: 'Georgia, serif' }} data-testid="text-hero-title">
            Inventing Today
          </h1>
          <button 
            className="bg-white text-primary hover:bg-gray-100 font-semibold text-base px-8 py-3 transition-colors duration-300"
            onClick={handleJoinNowClick}
            data-testid="button-join-now"
          >
            Take A Tour
          </button>
        </div>
      </div>

      {/* Bottom info section */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary/90 py-4 z-10">
        <div className="max-w-7xl mx-auto px-12 lg:px-16">
          <p className="text-white text-lg font-semibold">
            Inventing Today has a <span className="text-secondary">4-Step Innovation Curriculum</span>
          </p>
          <a 
            href="#program" 
            className="text-white text-sm underline hover:text-secondary transition-colors mt-1 inline-block"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
