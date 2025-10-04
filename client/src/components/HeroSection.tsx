import heroImage from "@assets/sss_1759573416818.png";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative h-screen w-full flex items-center overflow-hidden pt-32"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      data-testid="section-hero"
    >
      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-12 lg:px-16 -mt-16">
        <div className="max-w-2xl">
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight" data-testid="text-hero-title">
            Inventing Today.
            <br />
            Inspiring Tomorrow.
          </h1>
          <p className="text-white text-base sm:text-lg mb-8 leading-relaxed max-w-xl" data-testid="text-hero-description">
            Learn problem-solving, prototyping, and product-launch skills directly from Kenya's leading innovator, Morris Mbetsa, and his team of professionals.
          </p>
          <button 
            className="bg-secondary hover:bg-secondary/90 text-white font-semibold text-lg px-8 py-3 rounded-md transition-colors duration-300"
            onClick={handleJoinNowClick}
            data-testid="button-join-now"
          >
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
}
