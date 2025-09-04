import { useAuth } from "@/context/auth-context";
import { useLocation } from "wouter";
import { useEffect } from "react";
import EntrepreneurDashboard from "@/components/dashboard/entrepreneur-dashboard";
import InvestorDashboard from "@/components/dashboard/investor-dashboard";
import MentorDashboard from "@/components/dashboard/mentor-dashboard";

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/auth");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  switch (user.role) {
    case "entrepreneur":
      return <EntrepreneurDashboard />;
    case "investor":
      return <InvestorDashboard />;
    case "mentor":
      return <MentorDashboard />;
    default:
      return <div>Unknown role</div>;
  }
}
