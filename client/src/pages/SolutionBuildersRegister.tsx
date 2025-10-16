import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, GraduationCap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { insertSolutionBuildersRegistrationSchema, type InsertSolutionBuildersRegistration } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

const kenyanCounties = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Malindi",
  "Kitale", "Garissa", "Kakamega", "Nyeri", "Meru", "Kisii", "Naivasha"
];

export default function SolutionBuildersRegister() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showProjectField, setShowProjectField] = useState(false);

  const form = useForm<InsertSolutionBuildersRegistration>({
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
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: InsertSolutionBuildersRegistration) => {
      return await apiRequest("/api/solution-builders-registrations", {
        method: "POST",
        body: JSON.stringify(data),
      });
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
    },
  });

  const onSubmit = (data: InsertSolutionBuildersRegistration) => {
    const submissionData = {
      ...data,
      currentProject: showProjectField ? data.currentProject : "",
      justHereToLearn: showProjectField ? "no" : "yes",
    };
    registerMutation.mutate(submissionData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-primary/5 dark:bg-primary/10 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="mb-4 text-primary hover:text-primary/80"
            data-testid="button-back-home"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
                Solution Builders Registration
              </h1>
              <p className="text-muted-foreground mt-1" data-testid="text-page-subtitle">
                For innovators 18 and above ready to build real solutions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-card rounded-lg shadow-lg p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground mb-2" data-testid="text-form-title">
              Your Information
            </h2>
            <p className="text-sm text-muted-foreground" data-testid="text-form-description">
              Tell us about yourself and your innovation journey. All fields marked with * are required.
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
                      <Input placeholder="Enter your full name" {...field} data-testid="input-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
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
                  control={form.control}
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

              {/* Country and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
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
                  control={form.control}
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

              {/* Technical Background */}
              <FormField
                control={form.control}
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

              {/* Tell Me More About Yourself */}
              <FormField
                control={form.control}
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

              {/* Current Project */}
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
                    control={form.control}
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

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90 text-white"
                  disabled={registerMutation.isPending}
                  data-testid="button-submit-registration"
                >
                  {registerMutation.isPending ? (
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
        </div>
      </div>
    </div>
  );
}
