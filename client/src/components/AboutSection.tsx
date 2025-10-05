import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Globe, Lightbulb, Users, ArrowRight } from "lucide-react";
import heroImage from "@assets/stock_images/morris_mbetsa_teachi_b4ccc94f.jpg";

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
                src={heroImage} 
                alt="Morris Mbetsa Innovation Training Program" 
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
                  We don't just give students an education and experiences that set them up for success in a career. 
                  We help them succeed in their career—to discover a field they're passionate about and dare to lead it.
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

      {/* About Section */}
      <section className="bg-primary py-20 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-accent rounded-full blur-2xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Logo/Branding Side */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Morris Mbetsa</h3>
                  <p className="text-sm text-white/70">Innovation Program</p>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-secondary mb-4" data-testid="text-about-heading">
                About Our Program
              </h2>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-2 space-y-6">
              <p className="text-lg text-white/90 leading-relaxed" data-testid="text-about-intro">
                We are a leading innovation training program dedicated to empowering young minds aged 8-18. 
                With students from diverse backgrounds and locations, we're building the next generation of problem-solvers and inventors.
              </p>
              <p className="text-white/80 leading-relaxed" data-testid="text-about-mission">
                The Morris Mbetsa Innovation Training Program was established to provide young people with hands-on learning experiences 
                in innovation and entrepreneurship. Throughout our journey, we've helped hundreds of students transform their ideas into 
                real prototypes and products. As a pioneer in youth innovation education, the program has created pathways for young 
                inventors to develop both technical skills and entrepreneurial mindsets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="hover-elevate transition-all duration-300"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3" data-testid={`text-feature-title-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-feature-description-${index}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
