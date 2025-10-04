import heroImage from "@assets/sss_1759573416818.png";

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
      {/* Content with rounded blue overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-12 lg:px-16">
        <div className="relative inline-block">
          {/* Blue rounded blob background */}
          <div 
            className="absolute inset-0 bg-primary -ml-8 -mt-8 -mb-8 pr-24"
            style={{
              borderRadius: '0 200px 200px 0',
              width: 'calc(100% + 200px)'
            }}
          />
          
          {/* Text content */}
          <div className="relative z-10 py-12 pr-12">
            <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight" data-testid="text-hero-title">
              Inventing Today.
              <br />
              Inspiring Tomorrow.
            </h1>
            <p className="text-white text-base sm:text-lg mb-8 leading-relaxed max-w-xl" data-testid="text-hero-description">
              Learn problem-solving, prototyping, and product-launch skills directly from Kenya's leading innovator, Morris Mbetsa, and his team of professionals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
