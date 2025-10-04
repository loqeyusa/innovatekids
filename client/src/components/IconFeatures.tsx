import { Lightbulb, Wrench, Rocket, Users } from "lucide-react";

export default function IconFeatures() {
  const features = [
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
    <section className="py-16 bg-background border-b border-border" data-testid="section-icon-features">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center group hover:scale-105 transition-transform duration-300"
              data-testid={`feature-${index}`}
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
