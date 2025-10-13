import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertMentorRegistrationSchema, type InsertMentorRegistration } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const expertiseAreas = [
  "Electrician",
  "Mechanic (Automotive)",
  "Mechanic (Motorbike)",
  "Welder",
  "Metal Fabricator",
  "Wood Fabricator / Carpenter",
  "Plumber",
  "HVAC Technician",
  "Electronics Repair",
  "Solar Installation",
  "Software Engineer",
  "Designer",
  "Engineer (General)",
  "Craftsman",
  "Other"
];

const yearsOptions = [
  "Less than 1 year",
  "1-3 years",
  "4-7 years",
  "8-15 years",
  "More than 15 years"
];

const kenyanCounties = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo Marakwet", "Embu", "Garissa",
  "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi",
  "Kirinyaga", "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu", "Machakos",
  "Makueni", "Mandera", "Marsabit", "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi",
  "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua", "Nyeri", "Samburu", "Siaya",
  "Taita Taveta", "Tana River", "Tharaka Nithi", "Trans Nzoia", "Turkana", "Uasin Gishu",
  "Vihiga", "Wajir", "West Pokot"
];

export default function MentorRegister() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<InsertMentorRegistration>({
    resolver: zodResolver(insertMentorRegistrationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      country: "Kenya",
      location: "",
      expertiseArea: "",
      businessName: "",
      yearsOfExperience: "",
      skills: "",
      bio: ""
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
        title: "Thank you for registering as a mentor!",
        description: "Our team will reach out soon to discuss next steps.",
      });
      setTimeout(() => {
        setLocation('/');
      }, 2000);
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
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Hero Header */}
      <div className="bg-primary/10 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="mb-6 hover:bg-primary/10"
            data-testid="button-back-home"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Mentor Registration
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Join Kenya's National Hands-On Innovation Network and inspire the next generation
          </p>
        </div>
      </div>

      {/* Registration Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="shadow-lg">
          <CardContent className="p-6 md:p-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-2">Share Your Expertise</h2>
              <p className="text-muted-foreground">
                Fill in the form below to register as a mentor. We'll connect you with young innovators 
                who can benefit from your skills and experience.
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Full Name */}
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

                {/* Email Address */}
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

                {/* Phone Number */}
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

                {/* Profession / Skill Area */}
                <FormField
                  control={form.control}
                  name="expertiseArea"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Profession / Skill Area *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-mentor-expertise">
                            <SelectValue placeholder="Select your profession or skill area" />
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

                {/* Years of Experience */}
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

                {/* Location - County or Town */}
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location (County or Town) *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-mentor-location">
                            <SelectValue placeholder="Select your county or enter town below" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {kenyanCounties.map((county) => (
                            <SelectItem key={county} value={county}>
                              {county}
                            </SelectItem>
                          ))}
                          <SelectItem value="Other">Other (specify in bio)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Short Bio */}
                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Short Bio *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about yourself, your experience, and what you'd like to teach. Share your passion for your craft and how you'd like to inspire young innovators." 
                          className="min-h-[150px]"
                          {...field}
                          value={field.value || ""}
                          data-testid="textarea-mentor-bio"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Hidden fields for schema compliance */}
                <input type="hidden" {...form.register("country")} value="Kenya" />
                <input type="hidden" {...form.register("skills")} value={form.watch("bio") || ""} />

                {/* Submit Button */}
                <div className="pt-4">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    disabled={mutation.isPending}
                    data-testid="button-submit-mentor"
                  >
                    {mutation.isPending ? "Submitting..." : "Register as a Mentor"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Inspirational Note */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            By registering, you're taking the first step in empowering Kenya's next generation of innovators. 
            Together, we can build a brighter future through hands-on learning and mentorship.
          </p>
        </div>
      </div>
    </div>
  );
}
