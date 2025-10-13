import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Wrench, Lightbulb, Heart } from "lucide-react";

export default function MentorSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5" id="mentors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Call to Action Card */}
        <Card className="overflow-hidden border-2 shadow-lg">
          <CardContent className="p-0">
            {/* Header Section with Icon */}
            <div className="bg-primary/10 p-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/20 rounded-full mb-6">
                <Users className="w-10 h-10 text-primary" data-testid="icon-mentors" />
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-mentors-headline">
                Empower Kenya's Next Generation of Innovators
              </h2>
              
              <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-mentors-subheadline">
                Are you an expert, technician, or creative maker? Join our national movement to pass down real skills and inspire the next generation of Kenyan inventors and builders.
              </p>
            </div>

            {/* Content Section */}
            <div className="p-8 lg:p-12">
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6" data-testid="text-mentors-body">
                  Whether you're an <strong>electrician, mechanic, welder, fabricator, engineer, designer, or craftsman</strong> — your knowledge can change lives.
                </p>
                
                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6">
                  <span className="font-semibold text-primary">Inventing.Today</span> is building a <strong>National Hands-On Innovation Network</strong> that connects skilled professionals with curious young minds across Kenya.
                </p>
                
                <p className="text-base lg:text-lg text-foreground leading-relaxed">
                  Together, we can teach kids how to build, repair, and create solutions using the tools and wisdom already in our communities.
                </p>
              </div>

              {/* Feature Icons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <Wrench className="w-6 h-6 text-primary" data-testid="icon-skills" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Share Your Skills</h4>
                  <p className="text-sm text-muted-foreground">Pass down practical knowledge to eager learners</p>
                </div>

                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <Lightbulb className="w-6 h-6 text-primary" data-testid="icon-innovation" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Inspire Innovation</h4>
                  <p className="text-sm text-muted-foreground">Spark creativity in the next generation</p>
                </div>

                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <Heart className="w-6 h-6 text-primary" data-testid="icon-community" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Build Community</h4>
                  <p className="text-sm text-muted-foreground">Join a nationwide network of mentors</p>
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="text-center">
                <Link href="/mentor-register">
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105 shadow-md"
                    data-testid="button-register-mentor"
                  >
                    Register as a Mentor
                  </Button>
                </Link>
                
                <p className="text-sm text-muted-foreground mt-4" data-testid="text-mentor-cta-note">
                  Join us in shaping Kenya's future innovators
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
