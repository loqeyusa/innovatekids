import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Users, Calendar } from "lucide-react";
import { useState } from "react";

const programs = [
  {
    id: "young-innovators",
    name: "Young Innovators",
    ageRange: "8-12 years",
    duration: "3 months",
    schedule: "Weekends",
    price: "$299",
    features: ["Basic problem-solving", "Simple prototyping", "Team collaboration", "Parent workshops"]
  },
  {
    id: "teen-builders",
    name: "Teen Builders",
    ageRange: "13-16 years",
    duration: "6 months",
    schedule: "After school",
    price: "$499",
    features: ["Advanced prototyping", "Business fundamentals", "Mentor pairing", "Demo day presentation"]
  },
  {
    id: "future-leaders",
    name: "Future Leaders",
    ageRange: "17-18 years",
    duration: "12 months",
    schedule: "Flexible",
    price: "$799",
    features: ["Real-world projects", "Startup incubation", "Industry connections", "College prep support"]
  }
];

export default function RegistrationSection() {
  const [selectedProgram, setSelectedProgram] = useState("");
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "",
    interests: "",
    experience: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    console.log(`${field} updated:`, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration submitted:', { ...formData, program: selectedProgram });
    // todo: remove mock functionality - replace with actual registration API call
    alert('Registration submitted! You will receive a confirmation email shortly.');
  };

  const handleProgramSelect = (programId: string) => {
    setSelectedProgram(programId);
    console.log('Program selected:', programId);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background via-chart-3/5 to-chart-5/10 relative overflow-hidden" id="registration">
      {/* Colorful decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-chart-3/20 to-chart-5/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-primary/15 to-secondary/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4" data-testid="badge-registration">Get Started</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-registration-title">
            Register Your Child Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-registration-description">
            Choose the perfect program for your child's age and interests. All programs include global mentor access 
            and hands-on project experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Program Selection */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-programs-title">
              Choose a Program
            </h3>
            <div className="space-y-4 mb-8">
              {programs.map((program) => (
                <Card 
                  key={program.id}
                  className={`cursor-pointer transition-all duration-300 hover-elevate bg-gradient-to-br from-card via-card to-chart-3/5 border-2 shadow-xl ${
                    selectedProgram === program.id 
                      ? 'ring-4 ring-primary/50 border-primary shadow-2xl shadow-primary/20 bg-gradient-to-br from-primary/5 via-card to-chart-3/10' 
                      : 'border-transparent hover:border-chart-3/30'
                  }`}
                  onClick={() => handleProgramSelect(program.id)}
                  data-testid={`card-program-${program.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4 relative">
                      {selectedProgram === program.id && (
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-chart-3 to-chart-5 rounded-full flex items-center justify-center animate-bounce">
                          <CheckCircle className="h-5 w-5 text-white" />
                        </div>
                      )}
                      <div>
                        <h4 className="text-lg font-bold text-foreground mb-1" data-testid={`text-program-name-${program.id}`}>
                          {program.name}
                        </h4>
                        <p className="text-muted-foreground" data-testid={`text-program-age-${program.id}`}>
                          {program.ageRange}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" data-testid={`text-program-price-${program.id}`}>
                          {program.price}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span data-testid={`text-program-duration-${program.id}`}>{program.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span data-testid={`text-program-schedule-${program.id}`}>{program.schedule}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span>Small groups</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {program.features.map((feature, index) => (
                        <Badge 
                          key={index} 
                          className={`text-xs text-white border-0 ${
                            index % 4 === 0 ? 'bg-gradient-to-r from-chart-2 to-chart-3' :
                            index % 4 === 1 ? 'bg-gradient-to-r from-chart-3 to-chart-4' :
                            index % 4 === 2 ? 'bg-gradient-to-r from-chart-4 to-chart-5' :
                            'bg-gradient-to-r from-primary to-secondary'
                          }`}
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Colorful Registration Form */}
          <div>
            <Card className="bg-gradient-to-br from-card via-card to-primary/5 border-2 border-primary/20 shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-t-lg">
                <CardTitle className="text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" data-testid="text-form-title">
                  🎯 Registration Form
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Parent Information */}
                  <div>
                    <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                    <Input
                      id="parentName"
                      value={formData.parentName}
                      onChange={(e) => handleInputChange('parentName', e.target.value)}
                      required
                      data-testid="input-parent-name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      data-testid="input-phone"
                    />
                  </div>

                  {/* Child Information */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold mb-3" data-testid="text-child-info">Child Information</h4>
                    
                    <div>
                      <Label htmlFor="childName">Child's Name *</Label>
                      <Input
                        id="childName"
                        value={formData.childName}
                        onChange={(e) => handleInputChange('childName', e.target.value)}
                        required
                        data-testid="input-child-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="childAge">Child's Age *</Label>
                      <Select onValueChange={(value) => handleInputChange('childAge', value)}>
                        <SelectTrigger data-testid="select-child-age">
                          <SelectValue placeholder="Select age" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 11 }, (_, i) => i + 8).map((age) => (
                            <SelectItem key={age} value={age.toString()}>
                              {age} years old
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="interests">Interests & Hobbies</Label>
                      <Textarea
                        id="interests"
                        placeholder="What does your child enjoy? (e.g., building, coding, art, science...)"
                        value={formData.interests}
                        onChange={(e) => handleInputChange('interests', e.target.value)}
                        data-testid="textarea-interests"
                      />
                    </div>

                    <div>
                      <Label htmlFor="experience">Previous Experience</Label>
                      <Textarea
                        id="experience"
                        placeholder="Any previous experience with technology, programming, or building projects?"
                        value={formData.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                        data-testid="textarea-experience"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={!selectedProgram || !formData.parentName || !formData.email || !formData.childName || !formData.childAge}
                    data-testid="button-submit-registration"
                  >
                    Register Now
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="mt-6">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-2" data-testid="text-questions">Questions?</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Contact our admissions team
                </p>
                <p className="text-sm" data-testid="text-contact-email">
                  admissions@morrismbetsa.academy
                </p>
                <p className="text-sm" data-testid="text-contact-phone">
                  +1 (555) 123-4567
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}