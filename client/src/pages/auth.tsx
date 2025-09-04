import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Brain, DollarSign, GraduationCap } from "lucide-react";

export default function Auth() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });

  const roles = [
    {
      id: "entrepreneur",
      name: "Entrepreneur",
      icon: Brain,
      description: "I have a startup idea and need funding/mentorship",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      id: "investor",
      name: "Investor", 
      icon: DollarSign,
      description: "I want to discover and invest in promising startups",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      id: "mentor",
      name: "Mentor",
      icon: GraduationCap,
      description: "I want to guide and support entrepreneurs",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const payload = isLogin 
        ? { email: formData.email, password: formData.password }
        : { ...formData, role: selectedRole };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        login(data.user);
        toast({
          title: isLogin ? "Welcome back!" : "Account created successfully!",
          description: `Redirecting to your ${data.user.role} dashboard...`,
        });
        setLocation("/dashboard");
      } else {
        toast({
          title: "Error",
          description: data.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            {isLogin ? "Welcome Back" : "Join StartupConnect"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!isLogin && !selectedRole && (
            <div className="space-y-4">
              <Label className="text-sm font-medium">Choose your role:</Label>
              <div className="grid gap-3">
                {roles.map((role) => {
                  const IconComponent = role.icon;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className="p-4 border border-border rounded-lg text-left hover:border-primary transition-colors"
                      data-testid={`role-${role.id}`}
                    >
                      <div className={`${role.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                        <IconComponent className={`${role.color} h-6 w-6`} />
                      </div>
                      <h5 className="font-semibold mb-1">{role.name}</h5>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(isLogin || selectedRole) && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && selectedRole && (
                <div className="text-center mb-4">
                  <div className="inline-flex items-center bg-primary/10 px-4 py-2 rounded-full">
                    {(() => {
                      const role = roles.find(r => r.id === selectedRole);
                      const IconComponent = role?.icon || Brain;
                      return (
                        <>
                          <IconComponent className={`${role?.color} h-4 w-4 mr-2`} />
                          <span className="font-medium">{role?.name}</span>
                          <button
                            type="button"
                            onClick={() => setSelectedRole("")}
                            className="ml-2 text-muted-foreground hover:text-foreground"
                          >
                            ✏️
                          </button>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {!isLogin && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                        placeholder="John"
                        required
                        data-testid="input-firstName"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                        placeholder="Doe"
                        required
                        data-testid="input-lastName"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                  required
                  data-testid="input-password"
                />
              </div>

              {!isLogin && (
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                    data-testid="input-phone"
                  />
                </div>
              )}

              <Button type="submit" className="w-full" data-testid="button-submit">
                {isLogin ? "Sign In" : "Create Account"}
              </Button>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-muted-foreground text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setSelectedRole("");
                  setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    password: "",
                    phone: "",
                  });
                }}
                className="text-primary hover:underline"
                data-testid="toggle-auth-mode"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
