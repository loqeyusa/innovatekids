import { Lightbulb, Users, GraduationCap, Rocket } from "lucide-react";

const quickLinks = [
  {
    icon: Lightbulb,
    title: "Innovation Process",
    subtitle: "4-Step Methodology",
    href: "#program"
  },
  {
    icon: GraduationCap,
    title: "Programs",
    subtitle: "Age-Based Learning",
    href: "#registration"
  },
  {
    icon: Users,
    title: "Mentors",
    subtitle: "World-Class Engineers",
    href: "#mentors"
  },
  {
    icon: Rocket,
    title: "Get Started",
    subtitle: "Register Today",
    href: "#registration"
  }
];

export default function QuickLinks() {
  return (
    <section className="bg-background py-0 md:py-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="flex items-center gap-4 p-6 border-b md:border-b-0 md:border-r last:border-r-0 border-border hover-elevate transition-all duration-300 bg-background"
              data-testid={`quicklink-${index}`}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 flex items-center justify-center">
                  <link.icon className="w-10 h-10 text-muted-foreground" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground mb-0.5" data-testid={`quicklink-title-${index}`}>
                  {link.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`quicklink-subtitle-${index}`}>
                  {link.subtitle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
