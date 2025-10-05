import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Users } from "lucide-react";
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
  const handleMentorClick = (mentorId: number) => {
    console.log(`Mentor ${mentorId} profile clicked`);
  };

  const handleConnectClick = (mentorId: number, mentorName: string) => {
    console.log(`Connect with ${mentorName} clicked`);
  };

  return (
    <section className="py-16 bg-primary/10" id="mentors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary text-white" data-testid="badge-mentors">Global Network</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-mentors-title">
            Learn from World-Class Engineers
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-mentors-description">
            Our students learn directly from top hardware and software engineers at leading tech companies 
            who share their real-world experience and inspire the next generation.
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
                {/* Photo with rating badge */}
                <div className="relative">
                  <img 
                    src={mentor.image} 
                    alt={mentor.name}
                    className="w-full h-56 object-cover"
                    data-testid={`img-mentor-${mentor.id}`}
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-red-500 text-white border-0 shadow-lg">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      {mentor.rating}
                    </Badge>
                  </div>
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
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3" data-testid={`text-mentor-bio-${mentor.id}`}>
                    {mentor.bio}
                  </p>

                  {/* Connect Button */}
                  <Button 
                    className="w-full" 
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleConnectClick(mentor.id, mentor.name);
                    }}
                    data-testid={`button-connect-${mentor.id}`}
                  >
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}