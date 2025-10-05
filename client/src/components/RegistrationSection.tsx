import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Lightbulb, Rocket, Building } from "lucide-react";

const programs = [
  {
    id: "young-innovators",
    name: "YOUNG INNOVATORS",
    subtitle: "Ages 8-12 years",
    price: "299",
    period: "3 months",
    icon: Lightbulb,
    features: [
      "Basic problem-solving skills",
      "Simple prototyping projects",
      "Team collaboration activities",
      "Parent progress workshops"
    ],
    highlighted: false
  },
  {
    id: "teen-builders",
    name: "TEEN BUILDERS",
    subtitle: "Ages 13-16 years",
    price: "499",
    period: "6 months",
    icon: Rocket,
    features: [
      "Advanced prototyping techniques",
      "Business fundamentals training",
      "One-on-one mentor pairing",
      "Demo day presentation"
    ],
    highlighted: true
  },
  {
    id: "future-leaders",
    name: "FUTURE LEADERS",
    subtitle: "Ages 17-18 years",
    price: "799",
    period: "12 months",
    icon: Building,
    features: [
      "Real-world project experience",
      "Startup incubation support",
      "Industry connections & networking",
      "College preparation support"
    ],
    highlighted: false
  }
];

export default function RegistrationSection() {
  const scrollToContact = () => {
    console.log('Learn more clicked');
  };

  return (
    <section className="py-16 bg-background" id="registration">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary text-white" data-testid="badge-registration">Choose Your Program</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-registration-title">
            Programs for Every Age
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-registration-description">
            Choose the perfect program for your child's age and interests. All programs include mentor access 
            and hands-on project experience.
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <Card 
                key={program.id}
                className={`overflow-hidden transition-all duration-300 ${
                  program.highlighted 
                    ? 'shadow-2xl scale-105 md:scale-110 z-10' 
                    : 'shadow-lg hover-elevate'
                }`}
                data-testid={`card-program-${program.id}`}
              >
                {/* Header with icon and title */}
                <div className={`p-6 text-center ${
                  program.highlighted 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-800 text-gray-300'
                }`}>
                  <div className="flex justify-center mb-3">
                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                      program.highlighted ? 'bg-white/20' : 'bg-white/10'
                    }`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wide mb-1" data-testid={`text-program-name-${program.id}`}>
                    {program.name}
                  </h3>
                  <p className="text-xs opacity-90" data-testid={`text-program-subtitle-${program.id}`}>
                    {program.subtitle}
                  </p>
                </div>

                <CardContent className="p-6 bg-card">
                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-start justify-center">
                      <span className="text-2xl font-bold text-foreground">$</span>
                      <span className="text-5xl font-bold text-foreground" data-testid={`text-program-price-${program.id}`}>
                        {program.price}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1" data-testid={`text-program-period-${program.id}`}>
                      / {program.period}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {program.features.map((feature, index) => (
                      <li 
                        key={index} 
                        className="flex items-start text-sm text-muted-foreground"
                        data-testid={`text-feature-${program.id}-${index}`}
                      >
                        <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full ${
                      program.highlighted 
                        ? 'bg-green-500 hover:bg-green-600 text-white' 
                        : 'bg-gray-800 hover:bg-gray-900 text-white'
                    }`}
                    onClick={scrollToContact}
                    data-testid={`button-learn-more-${program.id}`}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}