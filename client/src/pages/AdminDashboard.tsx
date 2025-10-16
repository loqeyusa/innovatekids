import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Users, GraduationCap, CalendarDays, Wrench, Mail, Lightbulb } from "lucide-react";
import { type Registration, type MentorRegistration, type NewsletterSubscription, type SolutionBuildersRegistration } from "@shared/schema";
import { format } from "date-fns";

export default function AdminDashboard() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: registrations, isLoading: registrationsLoading } = useQuery<Registration[]>({
    queryKey: ["/api/admin/registrations"],
    enabled: isAuthenticated,
  });

  const { data: mentorRegistrations, isLoading: mentorRegistrationsLoading } = useQuery<MentorRegistration[]>({
    queryKey: ["/api/admin/mentor-registrations"],
    enabled: isAuthenticated,
  });

  const { data: newsletterSubscriptions, isLoading: newsletterSubscriptionsLoading } = useQuery<NewsletterSubscription[]>({
    queryKey: ["/api/admin/newsletter-subscriptions"],
    enabled: isAuthenticated,
  });

  const { data: solutionBuildersRegistrations, isLoading: solutionBuildersLoading } = useQuery<SolutionBuildersRegistration[]>({
    queryKey: ["/api/admin/solution-builders-registrations"],
    enabled: isAuthenticated,
  });

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-4">You do not have admin access.</p>
            <Button onClick={() => window.location.href = "/"}>Go Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const totalRegistrations = registrations?.length || 0;
  const totalChildren = registrations?.reduce((sum, reg) => sum + reg.children.length, 0) || 0;
  const totalMentors = mentorRegistrations?.length || 0;
  const totalSolutionBuilders = solutionBuildersRegistrations?.length || 0;
  const totalNewsletterSubscribers = newsletterSubscriptions?.length || 0;

  const programCounts = registrations?.reduce((acc, reg) => {
    acc[reg.program] = (acc[reg.program] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-admin-title">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {user?.firstName || user?.email}
              </p>
            </div>
            <Button
              variant="ghost"
              onClick={() => window.location.href = "/api/logout"}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-registrations">{totalRegistrations}</div>
              <p className="text-xs text-muted-foreground">
                Families registered
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-students">{totalChildren}</div>
              <p className="text-xs text-muted-foreground">
                Children enrolled
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Solution Builders</CardTitle>
              <Lightbulb className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-solution-builders">{totalSolutionBuilders}</div>
              <p className="text-xs text-muted-foreground">
                18+ registered
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Mentors</CardTitle>
              <Wrench className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-mentors">{totalMentors}</div>
              <p className="text-xs text-muted-foreground">
                Mentors registered
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Newsletter Subscribers</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-newsletter">{totalNewsletterSubscribers}</div>
              <p className="text-xs text-muted-foreground">
                Email subscribers
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Registrations Tabs */}
        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full max-w-4xl grid-cols-4">
            <TabsTrigger value="students" data-testid="tab-students">Student Registrations</TabsTrigger>
            <TabsTrigger value="solution-builders" data-testid="tab-solution-builders">Solution Builders</TabsTrigger>
            <TabsTrigger value="mentors" data-testid="tab-mentors">Mentors</TabsTrigger>
            <TabsTrigger value="newsletter" data-testid="tab-newsletter">Newsletter</TabsTrigger>
          </TabsList>

          {/* Student Registrations Tab */}
          <TabsContent value="students">
            <Card>
              <CardHeader>
                <CardTitle>Student Registrations</CardTitle>
              </CardHeader>
              <CardContent>
                {registrationsLoading ? (
                  <p className="text-center text-muted-foreground py-8">Loading registrations...</p>
                ) : registrations && registrations.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Parent Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Country</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Program</TableHead>
                          <TableHead>Children</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {registrations.map((registration) => (
                          <TableRow key={registration.id} data-testid={`row-registration-${registration.id}`}>
                            <TableCell className="font-medium">{registration.parentName}</TableCell>
                            <TableCell>{registration.email}</TableCell>
                            <TableCell>{registration.phone || "-"}</TableCell>
                            <TableCell>{registration.country || "-"}</TableCell>
                            <TableCell>{registration.location || "-"}</TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {registration.program.replace(/-/g, " ")}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col gap-1">
                                {registration.children.map((child, idx) => (
                                  <span key={idx} className="text-sm">
                                    {child.name} ({child.age} years)
                                  </span>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              {registration.createdAt ? format(new Date(registration.createdAt), "MMM d, yyyy") : "-"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No student registrations yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Solution Builders Tab */}
          <TabsContent value="solution-builders">
            <Card>
              <CardHeader>
                <CardTitle>Solution Builders Registrations (18+)</CardTitle>
              </CardHeader>
              <CardContent>
                {solutionBuildersLoading ? (
                  <p className="text-center text-muted-foreground py-8">Loading solution builders...</p>
                ) : solutionBuildersRegistrations && solutionBuildersRegistrations.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Technical Background</TableHead>
                          <TableHead>Current Project</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {solutionBuildersRegistrations.map((builder) => (
                          <TableRow key={builder.id} data-testid={`row-solution-builder-${builder.id}`}>
                            <TableCell className="font-medium">{builder.name}</TableCell>
                            <TableCell>{builder.email}</TableCell>
                            <TableCell>{builder.phone}</TableCell>
                            <TableCell>{builder.location}</TableCell>
                            <TableCell className="max-w-xs truncate" title={builder.technicalBackground}>
                              {builder.technicalBackground}
                            </TableCell>
                            <TableCell>
                              {builder.justHereToLearn === "yes" ? (
                                <Badge variant="secondary">Just here to learn</Badge>
                              ) : builder.currentProject ? (
                                <span className="text-sm max-w-xs truncate block" title={builder.currentProject}>
                                  {builder.currentProject}
                                </span>
                              ) : (
                                "-"
                              )}
                            </TableCell>
                            <TableCell>
                              {builder.createdAt ? format(new Date(builder.createdAt), "MMM d, yyyy") : "-"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No solution builders registrations yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mentor Registrations Tab */}
          <TabsContent value="mentors">
            <Card>
              <CardHeader>
                <CardTitle>Mentor Registrations</CardTitle>
              </CardHeader>
              <CardContent>
                {mentorRegistrationsLoading ? (
                  <p className="text-center text-muted-foreground py-8">Loading mentor registrations...</p>
                ) : mentorRegistrations && mentorRegistrations.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Country</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Expertise</TableHead>
                          <TableHead>Business</TableHead>
                          <TableHead>Experience</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mentorRegistrations.map((mentor) => (
                          <TableRow key={mentor.id} data-testid={`row-mentor-${mentor.id}`}>
                            <TableCell className="font-medium">{mentor.name}</TableCell>
                            <TableCell>{mentor.email}</TableCell>
                            <TableCell>{mentor.phone}</TableCell>
                            <TableCell>{mentor.country || "-"}</TableCell>
                            <TableCell>{mentor.location || "-"}</TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {mentor.expertiseArea}
                              </Badge>
                            </TableCell>
                            <TableCell>{mentor.businessName || "-"}</TableCell>
                            <TableCell>{mentor.yearsOfExperience}</TableCell>
                            <TableCell>
                              {mentor.createdAt ? format(new Date(mentor.createdAt), "MMM d, yyyy") : "-"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No mentor registrations yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Newsletter Subscriptions Tab */}
          <TabsContent value="newsletter">
            <Card>
              <CardHeader>
                <CardTitle>Newsletter Subscribers</CardTitle>
              </CardHeader>
              <CardContent>
                {newsletterSubscriptionsLoading ? (
                  <p className="text-center text-muted-foreground py-8">Loading newsletter subscribers...</p>
                ) : newsletterSubscriptions && newsletterSubscriptions.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Email</TableHead>
                          <TableHead>Subscribed Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {newsletterSubscriptions.map((subscription) => (
                          <TableRow key={subscription.id} data-testid={`row-newsletter-${subscription.id}`}>
                            <TableCell className="font-medium">{subscription.email}</TableCell>
                            <TableCell>
                              {subscription.createdAt ? format(new Date(subscription.createdAt), "MMM d, yyyy") : "-"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No newsletter subscribers yet.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
