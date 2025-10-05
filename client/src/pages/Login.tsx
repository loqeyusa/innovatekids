import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { UserCircle, Shield, GraduationCap } from "lucide-react";
import heroImage from "@assets/65_1759650593551.png";

export default function Login() {
  const [, setLocation] = useLocation();

  const handleDummyLogin = (role: string, destination: string) => {
    // In a real app, this would authenticate and set session
    // For now, just navigate to the portal
    setLocation(destination);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Image Background */}
      <div className="relative h-[300px] md:h-[400px] overflow-hidden">
        <img 
          src={heroImage}
          alt="Login Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/90"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-login-title">
              Welcome Back
            </h1>
            <p className="text-lg md:text-xl text-white/90" data-testid="text-login-subtitle">
              Sign in to access your portal
            </p>
          </div>
        </div>
      </div>

      {/* Login Options */}
      <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-10 pb-20">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl" data-testid="text-login-card-title">Select Your Role</CardTitle>
            <CardDescription data-testid="text-login-card-description">
              Choose how you'd like to sign in (Demo Mode)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Admin Login */}
              <Card className="hover-elevate cursor-pointer transition-all" onClick={() => handleDummyLogin('admin', '/admin')}>
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2" data-testid="text-admin-role">Admin</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Manage programs and registrations
                  </p>
                  <Button 
                    className="w-full"
                    variant="default"
                    data-testid="button-login-admin"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDummyLogin('admin', '/admin');
                    }}
                  >
                    Login as Admin
                  </Button>
                </CardContent>
              </Card>

              {/* Student Login */}
              <Card className="hover-elevate cursor-pointer transition-all" onClick={() => handleDummyLogin('student', '/student')}>
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2" data-testid="text-student-role">Student</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Access your learning portal
                  </p>
                  <Button 
                    className="w-full"
                    variant="default"
                    data-testid="button-login-student"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDummyLogin('student', '/student');
                    }}
                  >
                    Login as Student
                  </Button>
                </CardContent>
              </Card>

              {/* Mentor Login */}
              <Card className="hover-elevate cursor-pointer transition-all" onClick={() => handleDummyLogin('mentor', '/mentor')}>
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <UserCircle className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2" data-testid="text-mentor-role">Mentor</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Guide and support students
                  </p>
                  <Button 
                    className="w-full"
                    variant="default"
                    data-testid="button-login-mentor"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDummyLogin('mentor', '/mentor');
                    }}
                  >
                    Login as Mentor
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Back to Home */}
            <div className="text-center pt-4">
              <Button 
                variant="ghost"
                onClick={() => setLocation('/')}
                data-testid="button-back-home"
              >
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
