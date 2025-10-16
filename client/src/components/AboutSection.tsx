import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Globe, Lightbulb, Users, ArrowRight, Target, Brain, Wrench, Rocket, ChevronLeft, ChevronRight, Play } from "lucide-react";
import morrisImage from "@assets/FNq-L8TWYAcUzh7_1759631409989.jpg";
import stemClassImage from "@assets/group-of-multiracial-schoolkids-at-stem-class-buil-2025-02-11-16-18-12-utc_1759630785532.jpg";

export default function AboutSection() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  
  const videos = [
    {
      id: "68-4gVUDLgQ",
      url: "https://www.youtube.com/watch?v=68-4gVUDLgQ",
      title: "Innovation Showcase 1"
    },
    {
      id: "gurQlMcuy9A",
      url: "https://www.youtube.com/watch?v=gurQlMcuy9A",
      title: "Innovation Showcase 2"
    },
    {
      id: "YePwoanCAn0",
      url: "https://www.youtube.com/watch?v=YePwoanCAn0",
      title: "Innovation Showcase 3"
    },
    {
      id: "UU7FWSJnbKc",
      url: "https://www.youtube.com/watch?v=UU7FWSJnbKc",
      title: "Innovation Showcase 4"
    },
    {
      id: "FZXpFQl8v_o",
      url: "https://www.youtube.com/watch?v=FZXpFQl8v_o",
      title: "Innovation Showcase 5"
    },
    {
      id: "J5tTWVSMfUM",
      url: "https://www.youtube.com/watch?v=J5tTWVSMfUM",
      title: "Innovation Showcase 6"
    }
  ];

  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };
  const scrollToRegistration = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: GraduationCap,
      title: "Innovation Education",
      description: "Inventing Today was established by Morris Mbetsa to empower young minds with hands-on innovation training. We teach students to identify problems, design solutions, and build functional prototypes."
    },
    {
      icon: Globe,
      title: "Global Mentorship",
      description: "Our program connects students with world-class engineers and innovators from around the globe. Mentors provide guidance, industry insights, and real-world project experience."
    },
    {
      icon: Lightbulb,
      title: "Problem-Solving Skills",
      description: "Students learn the complete innovation cycle: identifying real-world problems, brainstorming creative solutions, prototyping, testing, and packaging products for market."
    },
    {
      icon: Users,
      title: "Age-Based Programs",
      description: "We offer structured learning pathways for three age groups: Young Innovators (8-12), Teen Builders (13-16), and Future Leaders (17-18), each designed for their developmental stage."
    }
  ];

  return (
    <div id="about">
      {/* Hero Section with CTA - Elevated Card Style */}
      <section className="bg-muted/30 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-lg shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
            {/* Image Side */}
            <div className="relative h-[300px] lg:h-auto">
              <img 
                src={morrisImage} 
                alt="Morris Mbetsa - Founder of Innovation Training Program" 
                className="w-full h-full object-cover"
                data-testid="img-about-hero"
              />
            </div>

            {/* Content Side */}
            <div className="bg-primary flex items-center justify-center p-8 lg:p-12">
              <div className="max-w-xl">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3" data-testid="text-hero-title">
                  Meet Morris Mbetsa
                </h2>
                <p className="text-lg text-secondary mb-4 font-semibold" data-testid="text-hero-subtitle">
                  Award-Winning African Inventor & Innovator
                </p>
                <p className="text-white/90 mb-6 leading-relaxed" data-testid="text-hero-description">
                  Morris Mbetsa is an award-winning African inventor, innovator, and entrepreneur with over 15 years of experience developing groundbreaking technologies that solve real-world challenges.
                </p>
                <p className="text-white/90 mb-6 leading-relaxed">
                  He is the Founder of <span className="font-semibold text-secondary">Numeral IoT</span>, one of Africa's most advanced device design and manufacturing facilities, where ideas are transformed into globally recognized products.
                </p>
                <p className="text-white/80 mb-8 leading-relaxed text-sm">
                  His innovations include Smart Water & Power Meters, Car Tracking Devices, Gas Meter Systems, Simba Speed Governor, Africa's First Passenger Drone, and Loqey Smart Lockbox (USA) each reflecting his lifelong mission to use technology, creativity, and purpose to make life better for people across Africa and the world.
                </p>
                <Button 
                  size="lg"
                  variant="secondary"
                  className="font-semibold"
                  onClick={scrollToRegistration}
                  data-testid="button-register-about"
                >
                  Join Our Innovation Community
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Program Exists Section */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src={stemClassImage} 
            alt="Students in STEM class" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/90"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              Why This Program Exists
            </h2>
          </div>
          
          <div className="space-y-8 text-center max-w-3xl mx-auto">
            <p className="text-xl lg:text-2xl font-semibold text-white">
              The world is changing fast.
            </p>
            
            <p className="text-lg text-white/90 leading-relaxed">
              Artificial Intelligence (AI) and automation are transforming every industry from transport to healthcare, agriculture to energy. 
              Many traditional jobs are disappearing, and the future belongs to <span className="font-semibold text-secondary">innovators</span> — 
              people who can think creatively, solve problems, and build solutions.
            </p>
            
            <p className="text-lg text-white/90 leading-relaxed">
              But innovation isn't something you learn from a textbook — it must be <span className="font-semibold text-secondary">nurtured, experienced, and practiced</span>.
            </p>
            
          </div>
        </div>
      </section>

      {/* About Section - Part 2: Solid Background with Feature Cards */}
      <section className="bg-primary py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Problem Identification",
                description: "Learn to identify real-world challenges and opportunities where innovation can make a meaningful impact in communities and industries."
              },
              {
                icon: Brain,
                title: "Creative Thinking",
                description: "Develop design thinking skills to brainstorm creative solutions and approach problems from multiple perspectives."
              },
              {
                icon: Wrench,
                title: "Hands-on Building",
                description: "Build functional prototypes using cutting-edge tools and technologies, bringing your innovative ideas to life."
              },
              {
                icon: Rocket,
                title: "Market Launch",
                description: "Master entrepreneurship fundamentals to package, pitch, and launch your products to real markets and customers."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center lg:text-left" data-testid={`feature-card-${index}`}>
                <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                  <feature.icon className="w-10 h-10 text-secondary" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Carousel Section */}
      <section className="bg-gradient-to-br from-background to-muted/30 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              See Innovation in Action
            </h2>
          </div>

          {/* Video Container with Navigation */}
          <div className="relative">
            {/* Video Embed */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black">
              <iframe
                key={currentVideoIndex}
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${videos[currentVideoIndex].id}?rel=0`}
                title={videos[currentVideoIndex].title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevVideo}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 group"
              aria-label="Previous video"
            >
              <ChevronLeft className="w-6 h-6 text-primary group-hover:text-primary/80" />
            </button>

            <button
              onClick={nextVideo}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 group"
              aria-label="Next video"
            >
              <ChevronRight className="w-6 h-6 text-primary group-hover:text-primary/80" />
            </button>

            {/* Video Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {videos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentVideoIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentVideoIndex 
                      ? 'w-8 bg-primary' 
                      : 'w-2 bg-primary/30 hover:bg-primary/50'
                  }`}
                  aria-label={`Go to video ${index + 1}`}
                />
              ))}
            </div>

            {/* Video Counter */}
            <div className="text-center mt-4">
              <p className="text-sm text-muted-foreground font-medium">
                Video {currentVideoIndex + 1} of {videos.length}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
