import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Globe, Lightbulb, Users, ArrowRight, Target, Brain, Wrench, Rocket } from "lucide-react";
import morrisImage from "@assets/FNq-L8TWYAcUzh7_1759631409989.jpg";
import stemClassImage from "@assets/group-of-multiracial-schoolkids-at-stem-class-buil-2025-02-11-16-18-12-utc_1759630785532.jpg";

export default function AboutSection() {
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
                  Join Our Innovation Community
                </h2>
                <p className="text-lg text-secondary mb-4" data-testid="text-hero-subtitle">
                  2025 enrollment is now open
                </p>
                <p className="text-white/80 mb-8 leading-relaxed" data-testid="text-hero-description">
                  Hi, my name is Morris Mbetsa. I'm an innovator, engineer, and educator passionate about empowering the next generation 
                  of problem-solvers. Through this program, we don't just give students an education and experiences that set them up for 
                  success in a career. We help them succeed in their career—to discover a field they're passionate about and dare to lead it.
                </p>
                <Button 
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-white font-semibold"
                  onClick={scrollToRegistration}
                  data-testid="button-register-now"
                >
                  Register Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Part 1: Background Image with Overlay */}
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Logo/Branding Side */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Morris Mbetsa</h3>
                  <p className="text-sm text-white/70">Innovation Program</p>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4" data-testid="text-about-heading">
                About Our Program
              </h2>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-2 space-y-6">
              <p className="text-lg text-white leading-relaxed" data-testid="text-about-intro">
                We are one of the leading innovation training programs in the world, empowering over 500 young minds aged 8-18, 
                with students from across different countries participating in the Morris Mbetsa Innovation Training Program.
              </p>
              <p className="text-white/90 leading-relaxed" data-testid="text-about-mission">
                The Morris Mbetsa Innovation Training Program was established by Morris Mbetsa to empower young innovators and it is 
                recognized globally. Throughout our great history, we have offered students access to hands-on learning experiences 
                that develop both technical skills and entrepreneurial mindsets. As a world leader in youth innovation education, 
                the program has pioneered change in the sector.
              </p>
              <button 
                className="text-secondary hover:text-secondary/80 font-semibold inline-flex items-center gap-2 transition-colors"
                onClick={scrollToRegistration}
                data-testid="button-read-more"
              >
                Read More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Part 2: Solid Background with Feature Cards */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Problem Identification",
                description: "Morris Mbetsa Innovation Training was established to teach young innovators how to identify real-world problems and it is recognized globally for this approach."
              },
              {
                icon: Brain,
                title: "Creative Thinking",
                description: "Morris Mbetsa Innovation Training was established to teach young innovators how to design creative solutions and it is recognized globally for this methodology."
              },
              {
                icon: Wrench,
                title: "Hands-on Building",
                description: "Morris Mbetsa Innovation Training was established to teach young innovators how to build functional prototypes and it is recognized globally for hands-on learning."
              },
              {
                icon: Rocket,
                title: "Market Launch",
                description: "Morris Mbetsa Innovation Training was established to teach young innovators how to package products for market and it is recognized globally for entrepreneurship."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center lg:text-left" data-testid={`feature-card-${index}`}>
                <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                  <feature.icon className="w-10 h-10 text-secondary" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-4" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
                <button 
                  className="text-secondary hover:text-secondary/80 font-semibold text-sm transition-colors"
                  onClick={scrollToRegistration}
                  data-testid={`button-learn-more-${index}`}
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
