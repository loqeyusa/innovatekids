import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertMentorRegistrationSchema, type InsertMentorRegistration } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import heroImage from "@assets/65_1759650593551.png";

const expertiseAreas = [
  "Motorbike Repair & Maintenance",
  "Automotive Mechanics (Engine)",
  "Automotive Body Shop & Painting",
  "Welding & Metal Fabrication",
  "Metal Fabrication",
  "Wood Fabrication & Carpentry",
  "Fiberglass Fabrication",
  "Electronics Repair",
  "Plumbing",
  "Electrical Work",
  "HVAC Systems",
  "Agricultural Machinery",
  "Solar Installation",
  "Other Hands-On Trade"
];

const yearsOptions = [
  "Less than 1 year",
  "1-3 years",
  "4-7 years",
  "8-15 years",
  "More than 15 years"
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

export default function MentorRegister() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedCountry, setSelectedCountry] = useState<string>("");

  const form = useForm<InsertMentorRegistration>({
    resolver: zodResolver(insertMentorRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      country: "",
      location: "",
      expertiseArea: "",
      businessName: "",
      yearsOfExperience: "",
      skills: ""
    }
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertMentorRegistration) => {
      const res = await apiRequest('POST', '/api/mentor-registrations', data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/mentor-registrations'] });
      toast({
        title: "Registration Successful!",
        description: "Thank you for joining our mentor network. We will contact you shortly.",
      });
      setLocation('/');
    },
    onError: (error) => {
      console.error('Mentor registration error:', error);
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: "There was an error submitting your registration. Please try again.",
      });
    }
  });

  const onSubmit = (data: InsertMentorRegistration) => {
    mutation.mutate(data);
  };

  const handleBack = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section 
        className="relative h-[400px] w-full flex items-center overflow-hidden"
        data-testid="section-hero-mentor-register"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="mb-8 text-white hover:bg-white/20"
            data-testid="button-back-home"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Become a Mentor
            </h1>
            <p className="text-xl text-white/90">
              Share your hands-on expertise with the next generation of innovators
            </p>
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Join Our Mentor Network</h2>
          <p className="text-muted-foreground">
            We're looking for hands-on practitioners like mechanics, fabricators, repair shop owners, and skilled tradespeople 
            to provide real-world experience to our trainees.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Mentor Information</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Personal Information</h3>
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your full name" 
                            {...field} 
                            data-testid="input-mentor-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder="your.email@example.com" 
                            {...field} 
                            data-testid="input-mentor-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input 
                            type="tel" 
                            placeholder="+254 712 345 678" 
                            {...field} 
                            data-testid="input-mentor-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Location */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Location</h3>
                  
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country *</FormLabel>
                        <Select 
                          onValueChange={(value) => {
                            field.onChange(value);
                            setSelectedCountry(value);
                            form.setValue('location', '');
                          }} 
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-mentor-country">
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

                  {selectedCountry && (
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            {selectedCountry === "Kenya" ? "County" : 
                             selectedCountry === "Nigeria" ? "State" : 
                             selectedCountry === "United States" ? "State" :
                             selectedCountry === "Canada" ? "Province" :
                             selectedCountry === "United Kingdom" ? "Region" :
                             selectedCountry === "India" ? "State/UT" :
                             "Region"} *
                          </FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-mentor-location">
                                <SelectValue placeholder={`Select ${selectedCountry === "Kenya" ? "county" : "location"}`} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {countryLocations[selectedCountry]?.map((loc) => (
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
                  )}
                </div>

                {/* Expertise */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Expertise & Experience</h3>
                  
                  <FormField
                    control={form.control}
                    name="expertiseArea"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Primary Expertise Area *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-mentor-expertise">
                              <SelectValue placeholder="Select your expertise area" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {expertiseAreas.map((area) => (
                              <SelectItem key={area} value={area}>
                                {area}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business/Shop Name (Optional)</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., ABC Motor Workshop, XYZ Fabrication Shop" 
                            {...field}
                            value={field.value || ""}
                            data-testid="input-mentor-business"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="yearsOfExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Years of Experience *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-mentor-years">
                              <SelectValue placeholder="Select years of experience" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {yearsOptions.map((years) => (
                              <SelectItem key={years} value={years}>
                                {years}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Skills & Services Description *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your skills, services, and what hands-on experience you can offer to trainees. E.g., engine diagnostics, welding techniques, fabrication processes, etc." 
                            className="min-h-[120px]"
                            {...field} 
                            data-testid="textarea-mentor-skills"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  disabled={mutation.isPending}
                  data-testid="button-submit-mentor"
                >
                  {mutation.isPending ? "Submitting..." : "Submit Mentor Registration"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Questions?</h3>
            <p className="text-muted-foreground mb-4">
              If you have any questions about the mentor program or need assistance with registration, please contact us:
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Email:</span>{" "}
                <a 
                  href="mailto:morris.mbetsa@numeraliot.com" 
                  className="text-primary hover:underline"
                  data-testid="link-contact-email"
                >
                  morris.mbetsa@numeraliot.com
                </a>
              </p>
              <p>
                <span className="font-medium">Phone:</span> +1612 7300817
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
