import heroImage from "@assets/envato-labs-image-edit - 2025-10-02T052309.346_1759371802915.png";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative h-screen w-full flex items-center"
      data-testid="section-hero"
    >
      {/* Left side - Content with dark blue background */}
      <div className="w-full lg:w-1/2 h-full bg-primary flex items-center justify-center px-12 lg:px-16">
        <div className="max-w-xl">
          <p className="text-white text-sm sm:text-base mb-4 font-medium" data-testid="text-hero-subtitle">
            The Best Innovation Training Program
          </p>
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-8" style={{ fontFamily: 'Georgia, serif' }} data-testid="text-hero-title">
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

      {/* Right side - Background image */}
      <div 
        className="hidden lg:block w-1/2 h-full"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
    </section>
  );
}
