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
    <section className="py-20 bg-gradient-to-br from-chart-2/10 via-muted/30 to-chart-4/10 relative overflow-hidden" id="mentors">
      {/* Colorful background elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-chart-2/30 to-chart-3/30 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-chart-4/30 to-chart-5/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-3xl"></div>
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
              className="hover-elevate cursor-pointer transition-all duration-300 bg-gradient-to-br from-card via-card to-chart-2/5 border-2 border-transparent hover:border-chart-2/40 shadow-xl hover:shadow-2xl relative overflow-hidden"
              onClick={() => handleMentorClick(mentor.id)}
              data-testid={`card-mentor-${mentor.id}`}
            >
              <CardContent className="p-6 relative">
                {/* Colorful corner decoration */}
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-chart-2/20 to-transparent rounded-br-3xl"></div>
                
                {/* Photo with colorful border */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-2 via-chart-3 to-chart-4 rounded-xl p-1">
                    <img 
                      src={mentor.image} 
                      alt={mentor.name}
                      className="w-full h-48 object-cover rounded-lg"
                      data-testid={`img-mentor-${mentor.id}`}
                    />
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-gradient-to-r from-chart-3 to-chart-5 text-white border-0 shadow-lg">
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

                {/* Colorful Specialties */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {mentor.specialties.map((specialty, index) => (
                    <Badge 
                      key={index} 
                      className={`text-xs text-white border-0 ${
                        index % 3 === 0 ? 'bg-gradient-to-r from-chart-2 to-chart-3' :
                        index % 3 === 1 ? 'bg-gradient-to-r from-chart-4 to-chart-5' :
                        'bg-gradient-to-r from-primary to-secondary'
                      }`}
                    >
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

        {/* Vibrant Join as Mentor CTA */}
        <Card className="bg-gradient-to-r from-chart-2 via-primary to-chart-4 text-white p-8 text-center border-4 border-white/20 shadow-2xl relative overflow-hidden">
          {/* Animated background patterns */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent transform rotate-12 animate-pulse"></div>
            <div className="absolute top-4 left-8 w-12 h-12 bg-chart-3/30 rounded-full animate-bounce"></div>
            <div className="absolute bottom-6 right-8 w-8 h-8 bg-chart-5/40 rounded-full animate-bounce delay-700"></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4" data-testid="text-mentor-cta-title">
              🎯 Are You an Experienced Engineer? 🚀
            </h3>
            <p className="text-xl mb-6 text-white/95" data-testid="text-mentor-cta-description">
              Join our global network of mentors and help shape the next generation of innovators
            </p>
            <Button 
              className="bg-gradient-to-r from-chart-3 to-chart-5 hover:from-chart-5 hover:to-chart-3 text-white font-bold border-2 border-white/30 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300" 
              size="lg"
              onClick={() => console.log('Become a Mentor clicked')}
              data-testid="button-become-mentor"
            >
              ⭐ Become a Mentor ⭐
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}