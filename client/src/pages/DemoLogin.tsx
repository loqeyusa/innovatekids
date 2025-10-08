import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { User, GraduationCap, Shield } from "lucide-react";

export default function DemoLogin() {
  const { toast } = useToast();

  const loginMutation = useMutation({
    mutationFn: async (role: string) => {
      const res = await apiRequest("POST", "/api/demo-login", { role });
      return await res.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Demo Login Successful",
        description: `Logged in as ${data.role}`,
      });
      
      setTimeout(() => {
        if (data.role === "admin") {
          window.location.href = "/admin";
        } else if (data.role === "mentor") {
          window.location.href = "/mentor";
        } else {
          window.location.href = "/student";
        }
      }, 500);
    },
    onError: () => {
      toast({
        title: "Demo Login Failed",
        description: "Please try again",
        variant: "destructive",
      });
    },
  });

  const roles = [
    {
      value: "admin",
      title: "Admin",
      description: "Access admin dashboard and manage registrations",
      icon: Shield,
      color: "text-red-500",
    },
    {
      value: "mentor",
      title: "Mentor",
      description: "Access mentor portal and view student progress",
      icon: GraduationCap,
      color: "text-blue-500",
    },
    {
      value: "student",
      title: "Student",
      description: "Access student portal and learning resources",
      icon: User,
      color: "text-green-500",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Demo Login</CardTitle>
            <CardDescription className="text-center">
              Select a role to instantly access the respective portal
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card 
                key={role.value}
                className="hover-elevate cursor-pointer"
                onClick={() => loginMutation.mutate(role.value)}
                data-testid={`card-demo-role-${role.value}`}
              >
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <Icon className={`h-12 w-12 ${role.color}`} />
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full" 
                    disabled={loginMutation.isPending}
                    data-testid={`button-login-${role.value}`}
                  >
                    {loginMutation.isPending ? "Logging in..." : `Login as ${role.title}`}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <Button 
            variant="outline" 
            onClick={() => window.location.href = "/"}
            data-testid="button-back-home"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
