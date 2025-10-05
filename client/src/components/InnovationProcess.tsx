import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Brain, Wrench, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "IDENTIFY PROBLEM",
    description: "Students learn to observe their environment and identify real-world problems that need solving.",
    icon: Target,
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "DESIGN SOLUTION",
    description: "Using creative thinking and design methodology to develop innovative solutions.",
    icon: Brain,
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "BUILD PROTOTYPE",
    description: "Hands-on creation of working prototypes using modern tools and technologies.",
    icon: Wrench,
    color: "bg-orange-500"
  },
  {
    id: 4,
    title: "PACKAGE PRODUCT",
    description: "Learn business skills to package and present solutions ready for the market.",
    icon: Rocket,
    color: "bg-purple-500"
  }
];

export default function InnovationProcess() {
  const scrollToRegistration = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 lg:py-20 bg-muted/30" id="program">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary text-white" data-testid="badge-section">Our Methodology</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-process-title">
            4-Step Innovation Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-process-description">
            Our proven methodology takes students from problem identification to market-ready solutions, 
            guided by world-class mentors every step of the way.
          </p>
        </div>

        {/* Visual Process Flow */}
        <div className="mb-12">
          <Card className="bg-card shadow-lg">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4">
                {steps.map((step, index) => {
                  const IconComponent = step.icon;
                  return (
                    <div key={step.id} className="flex items-center gap-4">
                      {/* Step Circle */}
                      <div className="flex flex-col items-center text-center">
                        <div className={`${step.color} w-20 h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center shadow-lg mb-3`}>
                          <IconComponent className="h-10 w-10 lg:h-12 lg:w-12 text-white" strokeWidth={2} />
                        </div>
                        <h3 className="text-xs lg:text-sm font-bold text-foreground uppercase tracking-wide" data-testid={`text-step-label-${step.id}`}>
                          {step.title}
                        </h3>
                      </div>
                      
                      {/* Arrow between steps */}
                      {index < steps.length - 1 && (
                        <ArrowRight className="hidden lg:block h-8 w-8 text-muted-foreground flex-shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Step Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <Card 
                key={step.id} 
                className="hover-elevate transition-all duration-300"
                data-testid={`card-step-${step.id}`}
              >
                <CardContent className="p-6">
                  <div className={`${step.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3" data-testid={`text-step-title-${step.id}`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-step-description-${step.id}`}>
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}