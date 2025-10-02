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
      <div className="relative z-10 bg-black/45 px-8 sm:px-12 py-12 rounded-xl max-w-[700px] mx-4">
        <h1 className="text-5xl sm:text-6xl font-bold mb-2" data-testid="text-hero-title">
          Inventing Today
        </h1>
        <p className="text-2xl sm:text-3xl font-semibold mb-4 text-yellow-400" data-testid="text-hero-tagline">
          Think. Make. Launch.
        </p>
        <p className="text-lg sm:text-xl leading-relaxed mb-6" data-testid="text-hero-subtext">
          Empowering kids to identify problems, design solutions, build prototypes, 
          and launch real-world innovations.
        </p>
        <Button 
          size="lg"
          className="bg-secondary hover:bg-secondary/90 text-white text-base px-6 py-3 h-auto rounded-lg"
          onClick={handleJoinNowClick}
          data-testid="button-join-now"
        >
          Join Now
        </Button>
      </div>
    </section>
  );
}
