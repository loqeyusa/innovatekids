import heroImage from "@assets/envato-labs-image-edit - 2025-10-02T052309.346_1759371802915.png";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative h-screen w-full flex items-center justify-center text-white text-center pt-[70px]"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      data-testid="section-hero"
    >
      {/* Content with brand color overlay */}
      <div className="relative z-10 px-12 sm:px-16 py-12 rounded-xl max-w-[800px] mx-4" style={{ backgroundColor: 'rgba(56, 66, 155, 0.65)' }}>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-2 text-white" data-testid="text-hero-title">
          Inventing Today
        </h1>
        <p className="text-3xl sm:text-4xl font-semibold mb-4 text-secondary" data-testid="text-hero-tagline">
          Think. Make. Launch.
        </p>
        <p className="text-xl sm:text-2xl leading-relaxed mb-8 text-white" data-testid="text-hero-subtext">
          Empowering kids to identify problems, design solutions, build prototypes, 
          and launch real-world innovations.
        </p>
        <button 
          className="bg-secondary hover:bg-white text-white hover:text-primary font-semibold text-lg px-8 py-4 rounded-full transition-colors duration-300"
          onClick={handleJoinNowClick}
          data-testid="button-join-now"
        >
          Join Now
        </button>
      </div>
    </section>
  );
}
