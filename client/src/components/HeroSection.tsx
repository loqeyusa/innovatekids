import { Button } from "@/components/ui/button";
import heroImage from "@assets/envato-labs-image-edit - 2025-10-02T052309.346_1759371802915.png";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative h-screen w-full flex items-center justify-center text-white text-center"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      data-testid="section-hero"
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 bg-black/40 px-8 py-12 rounded-xl max-w-2xl mx-4">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4" data-testid="text-hero-title">
          Inventing Today
        </h1>
        <p className="text-2xl sm:text-3xl lg:text-4xl mb-8 font-light" data-testid="text-hero-tagline">
          Think. Make. Launch.
        </p>
        <Button 
          size="lg"
          className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8 py-6 h-auto"
          onClick={handleJoinNowClick}
          data-testid="button-join-now"
        >
          Join Now
        </Button>
      </div>
    </section>
  );
}
