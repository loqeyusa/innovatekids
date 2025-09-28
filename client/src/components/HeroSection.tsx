import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Users, Globe, Award } from "lucide-react";
import heroImage from "@assets/generated_images/Morris_Mbetsa_hero_image_772a6ac4.png";

export default function HeroSection() {
  const handleRegisterClick = () => {
    console.log('Register Child clicked');
    // Smooth scroll to registration section
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMoreClick = () => {
    console.log('Learn More clicked');
    // Smooth scroll to program section
    document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-primary via-secondary to-chart-4 text-primary-foreground overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-chart-2/30 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-chart-3/40 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-chart-5/30 rounded-lg rotate-12 animate-bounce delay-1000"></div>
        <div className="absolute bottom-40 right-10 w-18 h-18 bg-accent/40 rounded-full animate-pulse delay-500"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent bg-[length:100px_100px] bg-repeat opacity-30"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-hero-title">
              Train the Next Generation of{" "}
              <span className="text-chart-2">Innovators</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90" data-testid="text-hero-description">
              Join Morris Mbetsa's revolutionary program where kids learn to identify problems, 
              design solutions, build prototypes, and package products ready for market.
            </p>
            
            {/* Stats with colorful backgrounds */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <Card className="bg-gradient-to-br from-chart-2/30 via-chart-2/20 to-transparent backdrop-blur-sm border-2 border-chart-2/40 p-4 text-center shadow-xl shadow-chart-2/20 hover-elevate">
                <div className="bg-chart-2 p-2 rounded-full w-fit mx-auto mb-2">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold" data-testid="text-stat-students">500+</div>
                <div className="text-sm text-primary-foreground/90 font-medium">Students</div>
              </Card>
              <Card className="bg-gradient-to-br from-chart-3/30 via-chart-3/20 to-transparent backdrop-blur-sm border-2 border-chart-3/40 p-4 text-center shadow-xl shadow-chart-3/20 hover-elevate">
                <div className="bg-chart-3 p-2 rounded-full w-fit mx-auto mb-2">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold" data-testid="text-stat-countries">50+</div>
                <div className="text-sm text-primary-foreground/90 font-medium">Countries</div>
              </Card>
              <Card className="bg-gradient-to-br from-chart-5/30 via-chart-5/20 to-transparent backdrop-blur-sm border-2 border-chart-5/40 p-4 text-center shadow-xl shadow-chart-5/20 hover-elevate">
                <div className="bg-chart-5 p-2 rounded-full w-fit mx-auto mb-2">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold" data-testid="text-stat-mentors">100+</div>
                <div className="text-sm text-primary-foreground/90 font-medium">Mentors</div>
              </Card>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-chart-3 hover:bg-chart-3/90 text-black font-semibold"
                onClick={handleRegisterClick}
                data-testid="button-hero-register"
              >
                Register Your Child
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20"
                onClick={handleLearnMoreClick}
                data-testid="button-hero-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src={heroImage} 
                alt="Morris Mbetsa with innovative students in modern lab"
                className="w-full h-auto"
                data-testid="img-hero"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Badge with gradient */}
            <Card className="absolute -bottom-6 -left-6 bg-gradient-to-br from-chart-3 to-chart-5 text-white p-4 shadow-2xl shadow-chart-3/40 border-2 border-white/20 animate-pulse">
              <div className="text-sm font-medium">Founded by</div>
              <div className="text-lg font-bold" data-testid="text-founder">Morris Mbetsa</div>
              <div className="text-sm font-medium">Legendary Innovator</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full border-2 border-white animate-ping"></div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}