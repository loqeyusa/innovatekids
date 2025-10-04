import heroImage from "@assets/sss_1759573416818.png";
import { Lightbulb, Wrench, Rocket, Users } from "lucide-react";

export default function HeroSection() {
  const handleJoinNowClick = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const steps = [
    {
      icon: Lightbulb,
      title: "Identify Problems",
      subtitle: "Think Big"
    },
    {
      icon: Wrench,
      title: "Design Solutions",
      subtitle: "Create Plans"
    },
    {
      icon: Rocket,
      title: "Build Prototypes",
      subtitle: "Make It Real"
    },
    {
      icon: Users,
      title: "Launch Products",
      subtitle: "Share Ideas"
    }
  ];

  return (
    <section 
      className="relative h-[500px] lg:h-[550px] w-full flex items-center overflow-visible pb-32"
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

      {/* White overlay box with 4 steps - positioned at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 transform translate-y-1/2">
        <div className="max-w-7xl mx-auto px-12 lg:px-16">
          <div className="bg-white dark:bg-card shadow-xl border border-border">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-4 p-6 ${index < steps.length - 1 ? 'border-b sm:border-b-0 sm:border-r border-border' : ''}`}
                  data-testid={`step-${index}`}
                >
                  <div className="flex-shrink-0">
                    <step.icon className="w-12 h-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
