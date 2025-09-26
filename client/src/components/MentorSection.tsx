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
    <section className="py-20 bg-muted/30" id="mentors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4" data-testid="badge-mentors">Global Network</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-mentors-title">
            Learn from World-Class Engineers
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-mentors-description">
            Our students learn directly from top hardware and software engineers at leading tech companies 
            who share their real-world experience and inspire the next generation.
          </p>
        </div>

        {/* Mentor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {mentors.map((mentor) => (
            <Card 
              key={mentor.id} 
              className="hover-elevate cursor-pointer transition-all duration-300"
              onClick={() => handleMentorClick(mentor.id)}
              data-testid={`card-mentor-${mentor.id}`}
            >
              <CardContent className="p-6">
                {/* Photo */}
                <div className="relative mb-4">
                  <img 
                    src={mentor.image} 
                    alt={mentor.name}
                    className="w-full h-48 object-cover rounded-lg"
                    data-testid={`img-mentor-${mentor.id}`}
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      {mentor.rating}
                    </Badge>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-lg font-bold text-foreground mb-1" data-testid={`text-mentor-name-${mentor.id}`}>
                  {mentor.name}
                </h3>
                <p className="text-sm text-primary font-medium mb-1" data-testid={`text-mentor-title-${mentor.id}`}>
                  {mentor.title}
                </p>
                <p className="text-sm text-muted-foreground mb-3" data-testid={`text-mentor-company-${mentor.id}`}>
                  {mentor.company}
                </p>

                {/* Location */}
                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <MapPin className="h-3 w-3 mr-1" />
                  <span data-testid={`text-mentor-location-${mentor.id}`}>{mentor.location}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    <span data-testid={`text-mentor-students-${mentor.id}`}>{mentor.students} students</span>
                  </div>
                  <span data-testid={`text-mentor-experience-${mentor.id}`}>{mentor.experience}</span>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {mentor.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-4" data-testid={`text-mentor-bio-${mentor.id}`}>
                  {mentor.bio}
                </p>

                {/* Connect Button */}
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConnectClick(mentor.id, mentor.name);
                  }}
                  data-testid={`button-connect-${mentor.id}`}
                >
                  Connect
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Join as Mentor CTA */}
        <Card className="bg-gradient-to-r from-chart-2 to-chart-4 text-white p-8 text-center">
          <h3 className="text-2xl font-bold mb-4" data-testid="text-mentor-cta-title">
            Are You an Experienced Engineer?
          </h3>
          <p className="text-lg mb-6 text-white/90" data-testid="text-mentor-cta-description">
            Join our global network of mentors and help shape the next generation of innovators
          </p>
          <Button 
            variant="secondary" 
            size="lg"
            onClick={() => console.log('Become a Mentor clicked')}
            data-testid="button-become-mentor"
          >
            Become a Mentor
          </Button>
        </Card>
      </div>
    </section>
  );
}