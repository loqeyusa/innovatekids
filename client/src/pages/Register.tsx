import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Plus, Trash2, GraduationCap, CheckCircle, Info } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertRegistrationSchema, type InsertRegistration, insertSolutionBuildersRegistrationSchema, type InsertSolutionBuildersRegistration } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import heroImage from "@assets/65_1759650593551.png";

const programs = [
  { id: "young-innovators", name: "Young Innovators", ageRange: "8-12 years", description: "Building Tomorrow's Innovators Today" },
  { id: "teen-builders", name: "Teen Builders", ageRange: "13-17 years", description: "Empowering Teens to Build Real Solutions" },
  { id: "solution-builders", name: "Solution Builders", ageRange: "18 and above", description: "For Innovators Ready to Change the World" }
];

const countryLocations: Record<string, string[]> = {
  "Kenya": [
    "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo Marakwet", "Embu", "Garissa",
    "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi",
    "Kirinyaga", "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu", "Machakos",
    "Makueni", "Mandera", "Marsabit", "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi",
    "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua", "Nyeri", "Samburu", "Siaya",
    "Taita Taveta", "Tana River", "Tharaka Nithi", "Trans Nzoia", "Turkana", "Uasin Gishu",
    "Vihiga", "Wajir", "West Pokot"
  ],
  "United States": [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", 
    "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", 
    "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", 
    "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", 
    "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", 
    "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", 
    "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", 
    "Wisconsin", "Wyoming"
  ],
  "United Kingdom": [
    "England", "Scotland", "Wales", "Northern Ireland"
  ],
  "Canada": [
    "Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador",
    "Northwest Territories", "Nova Scotia", "Nunavut", "Ontario", "Prince Edward Island",
    "Quebec", "Saskatchewan", "Yukon"
  ],
  "Nigeria": [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
    "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Federal Capital Territory",
    "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
    "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
    "Sokoto", "Taraba", "Yobe", "Zamfara"
  ],
  "South Africa": [
    "Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Limpopo", 
    "Mpumalanga", "North West", "Free State", "Northern Cape"
  ],
  "Ghana": [
    "Ahafo", "Ashanti", "Bono", "Bono East", "Central", "Eastern", 
    "Greater Accra", "North East", "Northern", "Oti", "Savannah", "Upper East", 
    "Upper West", "Volta", "Western", "Western North"
  ],
  "Australia": [
    "New South Wales", "Victoria", "Queensland", "Western Australia", "South Australia",
    "Tasmania", "Australian Capital Territory", "Northern Territory"
  ],
  "India": [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", 
    "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
    "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", 
    "Ladakh", "Lakshadweep", "Puducherry"
  ]
};

const kenyanCounties = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Malindi",
  "Kitale", "Garissa", "Kakamega", "Nyeri", "Meru", "Kisii", "Naivasha"
];

export default function Register() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [showProjectField, setShowProjectField] = useState(false);
  
  // Get query parameters from window.location.search (wouter's location doesn't include query string)
  const urlParams = new URLSearchParams(window.location.search);
  const programFromUrl = urlParams.get('program') || '';
  
  // Normalize the program name - future-leaders and solution-builders are the same program
  const normalizedProgram = programFromUrl === 'future-leaders' ? 'solution-builders' : programFromUrl;
  const isSolutionBuilders = normalizedProgram === 'solution-builders';

  const parentChildForm = useForm<InsertRegistration>({
    resolver: zodResolver(insertRegistrationSchema),
    defaultValues: {
      program: normalizedProgram,
      parentName: "",
      email: "",
      phone: "",
      country: "",
      location: "",
      children: [{ name: "", age: "", interests: "", experience: "" }]
    }
  });

  const solutionBuildersForm = useForm<InsertSolutionBuildersRegistration>({
    resolver: zodResolver(insertSolutionBuildersRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      country: "Kenya",
      location: "",
      technicalBackground: "",
      aboutYourself: "",
      currentProject: "",
      justHereToLearn: "no",
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: parentChildForm.control,
    name: "children"
  });

  useEffect(() => {
    if (normalizedProgram && parentChildForm.getValues().program !== normalizedProgram) {
      parentChildForm.setValue('program', normalizedProgram);
    }
  }, [normalizedProgram, parentChildForm]);

  useEffect(() => {
    const country = parentChildForm.getValues().country;
    if (country) {
      setSelectedCountry(country);
    }
  }, [parentChildForm]);

  const parentChildMutation = useMutation({
    mutationFn: async (data: InsertRegistration) => {
      const res = await apiRequest('POST', '/api/registrations', data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/registrations'] });
      toast({
        title: "Registration Successful!",
        description: "Only a limited number of people will be contacted since slots are limited.",
      });
      setLocation('/');
    },
    onError: (error) => {
      console.error('Registration error:', error);
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: "There was an error submitting your registration. Please try again.",
      });
    }
  });

  const solutionBuildersMutation = useMutation({
    mutationFn: async (data: InsertSolutionBuildersRegistration) => {
      return await apiRequest("POST", "/api/solution-builders-registrations", data);
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Thank you for joining the Solution Builders program. Our team will contact you soon.",
      });
      setTimeout(() => {
        setLocation("/");
      }, 2000);
    },
    onError: (error: Error) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  });

  const onParentChildSubmit = (data: InsertRegistration) => {
    const cleanedData: InsertRegistration = {
      ...data,
      phone: data.phone || undefined,
      country: data.country || "",
      location: data.location || "",
      children: data.children.map(child => ({
        name: child.name,
        age: child.age,
        interests: child.interests || undefined,
        experience: child.experience || undefined
      }))
    };
    parentChildMutation.mutate(cleanedData);
  };

  const onSolutionBuildersSubmit = (data: InsertSolutionBuildersRegistration) => {
    const submissionData = {
      ...data,
      currentProject: showProjectField ? data.currentProject : "",
      justHereToLearn: showProjectField ? "no" : "yes",
    };
    solutionBuildersMutation.mutate(submissionData);
  };

  const handleBack = () => {
    setLocation('/');
  };

  // Get the selected program details
  const selectedProgram = programs.find(p => p.id === normalizedProgram);
  const programTitle = selectedProgram?.name || "Morris Mbetsa Innovation Training Program";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative h-[300px] sm:h-[350px] md:h-[400px] w-full flex items-center overflow-hidden"
        data-testid="section-hero-register"
      >
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />

        <div className="absolute inset-0 bg-black/50" />

        <Button 
          variant="ghost" 
          onClick={handleBack}
          className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 text-white hover:bg-white/20 hover:text-white text-sm sm:text-base px-2 sm:px-4"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-1 sm:mr-2" />
          <span className="hidden xs:inline">Back to </span>Home
        </Button>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 text-center">
          <div className="max-w-3xl mx-auto">
            <Badge className="mb-3 sm:mb-4 bg-secondary text-white text-xs sm:text-sm" data-testid="badge-register">
              {selectedProgram ? `${selectedProgram.name} Program` : "Register Now"}
            </Badge>
            <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2" data-testid="text-register-title">
              {selectedProgram ? `${selectedProgram.name} Registration` : "Join Our Innovation Community"}
            </h1>
            <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed px-2" data-testid="text-register-description">
              {selectedProgram 
                ? selectedProgram.description 
                : "Complete the form below to register for the Morris Mbetsa Innovation Training Program"
              }
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12">
        {/* Info Alert for Selected Program */}
        {selectedProgram && (
          <Alert className="mb-4 sm:mb-6 border-primary/20 bg-primary/5">
            <Info className="h-4 w-4 text-primary flex-shrink-0" />
            <AlertDescription className="text-xs sm:text-sm">
              <strong>{selectedProgram.name}</strong> ({selectedProgram.ageRange}) - {selectedProgram.description}
            </AlertDescription>
          </Alert>
        )}

        {isSolutionBuilders ? (
          <Card className="shadow-xl">
            <CardHeader className="bg-primary/5 p-4 sm:p-6">
              <div className="flex items-center gap-2 sm:gap-3 justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <CardTitle className="text-center text-primary text-lg sm:text-xl" data-testid="text-form-title">
                  Your Information
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 text-center" data-testid="text-form-description">
                Tell us about yourself and your innovation journey. All fields marked with * are required.
              </p>

              <Form {...solutionBuildersForm}>
                <form onSubmit={solutionBuildersForm.handleSubmit(onSolutionBuildersSubmit)} className="space-y-4 sm:space-y-6">
                  <FormField
                    control={solutionBuildersForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your full name" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <FormField
                      control={solutionBuildersForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your.email@example.com" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={solutionBuildersForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="+254 712 345 678" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={solutionBuildersForm.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country *</FormLabel>
                          <FormControl>
                            <Input {...field} disabled data-testid="input-country" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={solutionBuildersForm.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location (County/City) *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-location">
                                <SelectValue placeholder="Select your location" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {kenyanCounties.map((county) => (
                                <SelectItem key={county} value={county} data-testid={`option-location-${county}`}>
                                  {county}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={solutionBuildersForm.control}
                    name="technicalBackground"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Technical Background *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your technical skills, education, or experience (e.g., programming languages, engineering background, design skills, etc.)"
                            className="min-h-[100px] resize-none"
                            {...field}
                            data-testid="textarea-technical-background"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={solutionBuildersForm.control}
                    name="aboutYourself"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tell Me More About Yourself *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Share your story, interests, goals, and what motivates you to innovate"
                            className="min-h-[120px] resize-none"
                            {...field}
                            data-testid="textarea-about-yourself"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4">
                    <FormLabel>Are you currently working on a project? *</FormLabel>
                    <RadioGroup
                      value={showProjectField ? "yes" : "no"}
                      onValueChange={(value) => setShowProjectField(value === "yes")}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="project-yes" data-testid="radio-project-yes" />
                        <Label htmlFor="project-yes" className="cursor-pointer">Yes, I have a project</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="project-no" data-testid="radio-project-no" />
                        <Label htmlFor="project-no" className="cursor-pointer">Just here to learn</Label>
                      </div>
                    </RadioGroup>

                    {showProjectField && (
                      <FormField
                        control={solutionBuildersForm.control}
                        name="currentProject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tell us about your project</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Describe your current project, what problem it solves, and what stage you're at"
                                className="min-h-[120px] resize-none"
                                {...field}
                                data-testid="textarea-current-project"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>

                  <div className="flex justify-center pt-2 sm:pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-secondary hover:bg-secondary/90 text-white px-8 sm:px-12 w-full sm:w-auto text-sm sm:text-base"
                      disabled={solutionBuildersMutation.isPending}
                      data-testid="button-submit-registration"
                    >
                      {solutionBuildersMutation.isPending ? (
                        "Submitting..."
                      ) : (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Complete Registration
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-xl">
            <CardHeader className="bg-primary/5 p-4 sm:p-6">
              <CardTitle className="text-center text-primary text-lg sm:text-xl" data-testid="text-form-title">
                Parent/Guardian Registration
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 text-center" data-testid="text-parent-form-description">
                Register your child(ren) for the {selectedProgram?.name || 'selected'} program. Please provide both parent/guardian and child information below.
              </p>
              <Form {...parentChildForm}>
                <form onSubmit={parentChildForm.handleSubmit(onParentChildSubmit)} className="space-y-4 sm:space-y-6">
                  <FormField
                    control={parentChildForm.control}
                    name="program"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Program *</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          value={field.value}
                          disabled={!!normalizedProgram}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-program">
                              <SelectValue placeholder="Select a program" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {programs.filter(p => p.id !== 'solution-builders').map((program) => (
                              <SelectItem key={program.id} value={program.id}>
                                {program.name} ({program.ageRange})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {normalizedProgram && (
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                            Program pre-selected based on your choice from the homepage
                          </p>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="border-t pt-4 sm:pt-6">
                    <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4" data-testid="text-parent-info">Parent/Guardian Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      <FormField
                        control={parentChildForm.control}
                        name="parentName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Parent/Guardian Name *</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter your name" 
                                {...field} 
                                data-testid="input-parent-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={parentChildForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input 
                                type="email"
                                placeholder="your@email.com" 
                                {...field} 
                                data-testid="input-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={parentChildForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem className="mt-4">
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel"
                              placeholder="+1 (555) 123-4567" 
                              {...field}
                              value={field.value || ""}
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
                      <FormField
                        control={parentChildForm.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country *</FormLabel>
                            <Select 
                              onValueChange={(value) => {
                                field.onChange(value);
                                setSelectedCountry(value);
                                parentChildForm.setValue("location", "");
                              }} 
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger data-testid="select-country">
                                  <SelectValue placeholder="Select country" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {Object.keys(countryLocations).map((country) => (
                                  <SelectItem key={country} value={country}>
                                    {country}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={parentChildForm.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Location (City/County/State) *</FormLabel>
                            <Select 
                              onValueChange={field.onChange} 
                              value={field.value}
                              disabled={!selectedCountry}
                            >
                              <FormControl>
                                <SelectTrigger data-testid="select-location">
                                  <SelectValue placeholder={selectedCountry ? "Select location" : "Select country first"} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {selectedCountry && countryLocations[selectedCountry]?.map((loc) => (
                                  <SelectItem key={loc} value={loc}>
                                    {loc}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="border-t pt-4 sm:pt-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4 gap-2">
                      <h3 className="text-base sm:text-lg font-semibold" data-testid="text-children-info">
                        Children Information
                      </h3>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => append({ name: "", age: "", interests: "", experience: "" })}
                        data-testid="button-add-child"
                        className="text-xs sm:text-sm w-full sm:w-auto"
                      >
                        <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        Add Another Child
                      </Button>
                    </div>

                    {fields.map((field, index) => (
                      <div key={field.id} className="mb-4 sm:mb-6 p-3 sm:p-4 border rounded-md bg-muted/20">
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                          <h4 className="font-medium text-sm sm:text-base" data-testid={`text-child-${index}`}>
                            Child {index + 1}
                          </h4>
                          {fields.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => remove(index)}
                              data-testid={`button-remove-child-${index}`}
                              className="h-8 w-8 p-0"
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                          <FormField
                            control={parentChildForm.control}
                            name={`children.${index}.name`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Child's Name *</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="Enter child's name" 
                                    {...field} 
                                    data-testid={`input-child-name-${index}`}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={parentChildForm.control}
                            name={`children.${index}.age`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Child's Age *</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid={`select-child-age-${index}`}>
                                      <SelectValue placeholder="Select age" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {Array.from({ length: 10 }, (_, i) => i + 8).map((age) => (
                                      <SelectItem key={age} value={age.toString()}>
                                        {age} years old
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={parentChildForm.control}
                          name={`children.${index}.interests`}
                          render={({ field }) => (
                            <FormItem className="mt-3 sm:mt-4">
                              <FormLabel>Interests & Hobbies</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="What does your child enjoy? (e.g., building, coding, art, science...)" 
                                  {...field}
                                  value={field.value || ""}
                                  data-testid={`textarea-interests-${index}`}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={parentChildForm.control}
                          name={`children.${index}.experience`}
                          render={({ field }) => (
                            <FormItem className="mt-3 sm:mt-4">
                              <FormLabel>Previous Experience</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Any previous experience with technology, programming, or building projects?" 
                                  {...field}
                                  value={field.value || ""}
                                  data-testid={`textarea-experience-${index}`}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-center pt-2 sm:pt-4">
                    <Button 
                      type="submit" 
                      size="lg"
                      className="bg-secondary hover:bg-secondary/90 text-white px-8 sm:px-12 w-full sm:w-auto text-sm sm:text-base"
                      disabled={parentChildMutation.isPending}
                      data-testid="button-submit-registration"
                    >
                      {parentChildMutation.isPending ? "Submitting..." : "Submit Registration"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        <Card className="mt-4 sm:mt-6">
          <CardContent className="p-4 sm:p-6 text-center">
            <h4 className="font-semibold mb-2 text-sm sm:text-base" data-testid="text-questions">Questions?</h4>
            <p className="text-xs sm:text-sm text-muted-foreground mb-2">
              Contact our admissions team
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center text-xs sm:text-sm">
              <a 
                href="mailto:morris.mbetsa@numeraliot.com" 
                className="text-primary hover:underline"
                data-testid="link-contact-email"
              >
                morris.mbetsa@numeraliot.com
              </a>
              <span className="hidden sm:inline text-muted-foreground">|</span>
              <a 
                href="tel:+16127300817" 
                className="text-primary hover:underline"
                data-testid="link-contact-phone"
              >
                +1612 7300817
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
