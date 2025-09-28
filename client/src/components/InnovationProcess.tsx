import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Cog, Hammer, Package } from "lucide-react";
import processImage from "@assets/generated_images/Innovation_process_diagram_f85924bb.png";

const steps = [
  {
    id: 1,
    title: "Identify Problem",
    description: "Students learn to observe their environment and identify real-world problems that need solving.",
    icon: Lightbulb,
    color: "bg-chart-1",
    details: ["Research techniques", "Problem validation", "Market analysis", "User interviews"]
  },
  {
    id: 2,
    title: "Design Solution",
    description: "Using creative thinking and design methodology to develop innovative solutions.",
    icon: Cog,
    color: "bg-chart-2",
    details: ["Brainstorming sessions", "Design thinking", "Sketching & wireframes", "Solution validation"]
  },
  {
    id: 3,
    title: "Build Prototype",
    description: "Hands-on creation of working prototypes using modern tools and technologies.",
    icon: Hammer,
    color: "bg-chart-3",
    details: ["3D printing", "Electronics", "Programming", "Testing & iteration"]
  },
  {
    id: 4,
    title: "Package Product",
    description: "Learn business skills to package and present solutions ready for the market.",
    icon: Package,
    color: "bg-chart-4",
    details: ["Business planning", "Marketing strategy", "Presentation skills", "Launch preparation"]
  }
];

export default function InnovationProcess() {
  const handleStepClick = (stepId: number) => {
    console.log(`Step ${stepId} clicked`);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background via-accent/5 to-chart-2/10 relative overflow-hidden" id="program">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent"></div>
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-chart-2/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-chart-4/20 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4" data-testid="badge-section">Our Methodology</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-process-title">
            4-Step Innovation Process
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-process-description">
            Our proven methodology takes students from problem identification to market-ready solutions, 
            guided by world-class mentors every step of the way.
          </p>
        </div>

        {/* Process Diagram */}
        <div className="mb-16">
          <img 
            src={processImage} 
            alt="4-Step Innovation Process Diagram"
            className="w-full max-w-4xl mx-auto rounded-xl shadow-lg"
            data-testid="img-process-diagram"
          />
        </div>

        {/* Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <Card 
                key={step.id} 
                className="hover-elevate cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-primary/30 bg-gradient-to-br from-card via-card to-accent/5 shadow-xl"
                onClick={() => handleStepClick(step.id)}
                data-testid={`card-step-${step.id}`}
              >
                <CardContent className="p-6 relative">
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-3xl"></div>
                  
                  {/* Animated Icon */}
                  <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg hover:scale-110 transition-transform duration-300 relative overflow-hidden`}>
                    <IconComponent className="h-8 w-8 text-white relative z-10" />
                    <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse"></div>
                  </div>

                  {/* Step Number */}
                  <Badge variant="outline" className="mb-3" data-testid={`badge-step-${step.id}`}>
                    Step {step.id}
                  </Badge>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`text-step-title-${step.id}`}>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4" data-testid={`text-step-description-${step.id}`}>
                    {step.description}
                  </p>

                  {/* Details */}
                  <ul className="space-y-2">
                    {step.details.map((detail, index) => (
                      <li key={index} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-chart-2 rounded-full mr-2"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Vibrant Call to Action */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-primary via-secondary to-chart-4 text-primary-foreground p-8 border-4 border-white/20 shadow-2xl relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform skew-x-12 translate-x-full animate-[shimmer_3s_infinite]"></div>
            <div className="absolute top-4 left-4 w-8 h-8 bg-chart-3/40 rounded-full animate-bounce"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 bg-chart-5/40 rounded-full animate-bounce delay-500"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 animate-pulse" data-testid="text-cta-title">
                🚀 Ready to Start Your Child's Innovation Journey? 🌟
              </h3>
              <p className="text-xl mb-6 text-primary-foreground/95" data-testid="text-cta-description">
                Join hundreds of young innovators learning to solve real-world problems
              </p>
              <button 
                className="bg-gradient-to-r from-chart-3 to-chart-5 hover:from-chart-5 hover:to-chart-3 text-white font-bold px-10 py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-white/30"
                onClick={() => console.log('Start Journey clicked')}
                data-testid="button-start-journey"
              >
                ✨ Start the Journey ✨
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}