import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users } from "lucide-react";
import femaleMentorImage from "@assets/generated_images/Female_software_engineer_mentor_1b1f7835.png";
import maleMentorImage from "@assets/generated_images/Male_hardware_engineer_mentor_314dc536.png";

// todo: remove mock functionality
const mentors = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    title: "Senior Software Engineer",
    company: "Google",
    location: "San Francisco, USA",
    specialties: ["AI/ML", "Mobile Apps", "Cloud Computing"],
    experience: "8 years",
    rating: 4.9,
    students: 45,
    image: femaleMentorImage,
    bio: "Leading AI innovations at Google, passionate about teaching the next generation of tech leaders."
  },
  {
    id: 2,
    name: "Prof. David Okafor",
    title: "Hardware Engineering Lead",
    company: "Tesla",
    location: "Austin, USA",
    specialties: ["Robotics", "IoT", "Electronics"],
    experience: "12 years",
    rating: 4.8,
    students: 38,
    image: maleMentorImage,
    bio: "Designing the future of autonomous systems and sustainable technology solutions."
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    title: "Product Design Director",
    company: "Microsoft",
    location: "Seattle, USA",
    specialties: ["UX Design", "Product Strategy", "Innovation"],
    experience: "10 years",
    rating: 4.9,
    students: 52,
    image: femaleMentorImage,
    bio: "Creating user-centered designs that solve complex problems and improve lives globally."
  },
  {
    id: 4,
    name: "Dr. James Kim",
    title: "Research Scientist",
    company: "OpenAI",
    location: "London, UK",
    specialties: ["Machine Learning", "Natural Language", "Research"],
    experience: "6 years",
    rating: 4.7,
    students: 29,
    image: maleMentorImage,
    bio: "Advancing AI research to create beneficial artificial intelligence for humanity."
  }
];

export default function MentorSection() {
  return (
    <section className="py-16 bg-primary/10" id="mentors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary text-white" data-testid="badge-mentors">Global Network</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-mentors-title">
            Learn from Real-World Professionals
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-mentors-description">
            Our students learn from everyday professionals who solve real problems and want to share 
            their practical experience with young people and kids.
          </p>
        </div>

        {/* Mentor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor) => (
            <Card 
              key={mentor.id} 
              className="hover-elevate transition-all duration-300 overflow-hidden"
              data-testid={`card-mentor-${mentor.id}`}
            >
              <CardContent className="p-0">
                {/* Photo */}
                <div className="relative">
                  <img 
                    src={mentor.image} 
                    alt={mentor.name}
                    className="w-full h-56 object-cover"
                    data-testid={`img-mentor-${mentor.id}`}
                  />
                </div>

                <div className="p-6">
                  {/* Name and Company */}
                  <h3 className="text-lg font-bold text-foreground mb-2" data-testid={`text-mentor-name-${mentor.id}`}>
                    {mentor.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4" data-testid={`text-mentor-company-${mentor.id}`}>
                    {mentor.company}
                  </p>

                  {/* Specialties - What they're good at */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {mentor.specialties.map((specialty, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary"
                        className="text-xs"
                        data-testid={`badge-specialty-${mentor.id}-${index}`}
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-mentor-bio-${mentor.id}`}>
                    {mentor.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action for Mentor Registration */}
        <div className="mt-16 text-center">
          <Card className="max-w-3xl mx-auto bg-primary/5">
            <CardContent className="p-8">
              <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold text-foreground mb-4" data-testid="text-mentor-cta-title">
                Are You a Hands-On Practitioner?
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-mentor-cta-description">
                Join our mentor network! We're looking for mechanics, fabricators, repair shop owners, 
                and skilled tradespeople across Kenya to provide real-world experience to our trainees.
              </p>
              <Link href="/mentor-register">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90"
                  data-testid="button-become-mentor"
                >
                  Become a Mentor
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}