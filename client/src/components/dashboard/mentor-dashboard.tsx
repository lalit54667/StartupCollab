import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { useLocation } from "wouter";
import Sidebar from "./sidebar";
import StatsCard from "@/components/ui/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { dummyMatches } from "@/lib/dummy-data";
import { Calendar, Clock, User, CheckCircle, XCircle, BookOpen, Video, MessageSquare } from "lucide-react";

export default function MentorDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeSection, setActiveSection] = useState("overview");

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const mentorshipRequests = [
    {
      id: "1",
      entrepreneur: "Rahul Sharma",
      startup: "EcoDelivery Platform",
      industry: "Green Tech",
      stage: "MVP Development",
      requestDate: "2 days ago",
      message: "Looking for guidance on scaling our delivery platform and team building strategies.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: "2",
      entrepreneur: "Ananya Reddy",
      startup: "HealthTech AI Diagnostics",
      industry: "HealthTech",
      stage: "Beta Testing",
      requestDate: "1 week ago",
      message: "Need help with product strategy and go-to-market planning for our AI diagnostic tool.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b2e84dbb?w=60&h=60&fit=crop&crop=face"
    }
  ];

  const upcomingSessions = [
    {
      id: "1",
      entrepreneur: "Kavitha Kumar",
      startup: "EdTech Regional Languages",
      date: "Tomorrow",
      time: "2:00 PM",
      duration: "60 min",
      type: "Video Call",
      topic: "Product Development Strategy"
    },
    {
      id: "2",
      entrepreneur: "Vikram Patel",
      startup: "AgriTech Solutions",
      date: "Friday",
      time: "4:00 PM",
      duration: "45 min",
      type: "Video Call",
      topic: "Market Expansion Planning"
    }
  ];

  const resources = [
    {
      id: "1",
      title: "Startup Funding Guide",
      type: "Document",
      description: "Comprehensive guide to raising seed and Series A funding in India",
      downloads: 245,
      category: "Funding"
    },
    {
      id: "2",
      title: "Product-Market Fit Framework",
      type: "Template",
      description: "Step-by-step framework to achieve product-market fit",
      downloads: 189,
      category: "Product"
    },
    {
      id: "3",
      title: "Team Building Best Practices",
      type: "Video",
      description: "How to build and scale high-performing startup teams",
      downloads: 156,
      category: "Team"
    }
  ];

  const renderOverview = () => (
    <div className="dashboard-section">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Active Mentees" value={12} icon="users" color="primary" />
        <StatsCard title="Sessions This Month" value={24} icon="calendar" color="secondary" />
        <StatsCard title="Pending Requests" value={5} icon="inbox" color="accent" />
        <StatsCard title="Total Hours" value="145h" icon="clock" color="purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold" data-testid={`session-entrepreneur-${session.id}`}>{session.entrepreneur}</h4>
                    <p className="text-sm text-muted-foreground">{session.startup}</p>
                  </div>
                  <span className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs">
                    {session.date}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center text-muted-foreground">
                      <Clock className="mr-1 h-3 w-3" />
                      {session.time}
                    </span>
                    <span className="flex items-center text-muted-foreground">
                      <Video className="mr-1 h-3 w-3" />
                      {session.duration}
                    </span>
                  </div>
                  <Button size="sm" data-testid={`button-join-session-${session.id}`}>
                    Join Session
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Topic: {session.topic}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Mentorship Requests</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mentorshipRequests.map((request) => (
              <div key={request.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3 mb-3">
                  <img src={request.image} alt={request.entrepreneur} className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <h4 className="font-semibold" data-testid={`request-entrepreneur-${request.id}`}>{request.entrepreneur}</h4>
                    <p className="text-sm text-muted-foreground">{request.startup} • {request.industry}</p>
                    <p className="text-xs text-muted-foreground">{request.requestDate}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground mb-3">{request.message}</p>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" data-testid={`button-decline-${request.id}`}>
                    <XCircle className="mr-1 h-3 w-3" />
                    Decline
                  </Button>
                  <Button size="sm" data-testid={`button-accept-${request.id}`}>
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Accept
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="dashboard-section">
      <Card>
        <CardHeader>
          <CardTitle>Mentor Profile & Expertise</CardTitle>
          <p className="text-muted-foreground">Update your profile to attract the right mentees</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Areas of Expertise</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["Product Development", "Technology", "Marketing", "Sales", "Operations", "Strategy", "Fundraising", "Team Building"].map((expertise) => (
                    <label key={expertise} className="flex items-center">
                      <input type="checkbox" className="rounded border-border mr-2" />
                      <span className="text-sm">{expertise}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Industry Experience</Label>
                <div className="space-y-2 mt-2">
                  {["Technology", "Healthcare", "Fintech", "Education", "E-commerce", "Manufacturing"].map((industry) => (
                    <label key={industry} className="flex items-center">
                      <input type="checkbox" className="rounded border-border mr-2" />
                      <span className="text-sm">{industry}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="availability">Availability</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2-5">2-5 hours/week</SelectItem>
                    <SelectItem value="5-10">5-10 hours/week</SelectItem>
                    <SelectItem value="10-15">10-15 hours/week</SelectItem>
                    <SelectItem value="15+">15+ hours/week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="languages">Languages</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["English", "Hindi", "Tamil", "Telugu", "Bengali", "Marathi"].map((language) => (
                    <label key={language} className="flex items-center">
                      <input type="checkbox" className="rounded border-border mr-2" />
                      <span className="text-sm">{language}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div>
              <Label htmlFor="bio">Professional Bio</Label>
              <Textarea
                id="bio"
                rows={4}
                placeholder="Share your background, experience, and mentoring philosophy..."
                data-testid="textarea-mentor-bio"
              />
            </div>
            
            <div>
              <Label htmlFor="approach">Mentoring Approach</Label>
              <Textarea
                id="approach"
                rows={3}
                placeholder="Describe your mentoring style and what mentees can expect from working with you..."
                data-testid="textarea-mentoring-approach"
              />
            </div>
            
            <Button type="button" data-testid="button-update-mentor-profile">
              Update Mentor Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  const renderMatches = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">AI-Matched Entrepreneurs</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dummyMatches.filter(m => !m.type.includes("Investor")).map((match) => (
          <Card key={match.id}>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4 mb-4">
                <img src={match.image} alt={match.name} className="w-12 h-12 rounded-full" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold" data-testid={`entrepreneur-match-${match.id}`}>{match.name}</h4>
                    <span className="bg-secondary/20 text-secondary px-2 py-1 rounded-full text-xs font-medium">
                      {match.score}% Match
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{match.bio}</p>
                  <div className="text-xs text-muted-foreground mb-3">
                    {match.expertise && <span>Needs help with: {match.expertise}</span>}
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" data-testid={`button-view-entrepreneur-${match.id}`}>
                      View Profile
                    </Button>
                    <Button size="sm" data-testid={`button-offer-mentorship-${match.id}`}>
                      Offer Mentorship
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSessions = () => (
    <div className="dashboard-section">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Mentorship Sessions</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button data-testid="button-schedule-session">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule New Session
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Schedule Mentorship Session</DialogTitle>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="mentee">Select Mentee</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose mentee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rahul">Rahul Sharma</SelectItem>
                    <SelectItem value="ananya">Ananya Reddy</SelectItem>
                    <SelectItem value="kavitha">Kavitha Kumar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input type="date" id="date" data-testid="input-session-date" />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input type="time" id="time" data-testid="input-session-time" />
                </div>
              </div>
              <div>
                <Label htmlFor="duration">Duration</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="45">45 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                    <SelectItem value="90">90 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="topic">Session Topic</Label>
                <Input id="topic" placeholder="What will you discuss?" data-testid="input-session-topic" />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline">Cancel</Button>
                <Button type="button" data-testid="button-confirm-schedule">Schedule Session</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {upcomingSessions.map((session) => (
          <Card key={session.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold" data-testid={`upcoming-session-${session.id}`}>{session.entrepreneur}</h4>
                  <p className="text-sm text-muted-foreground">{session.startup}</p>
                </div>
                <span className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs">
                  {session.date}
                </span>
              </div>
              
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span>{session.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Duration:</span>
                  <span>{session.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span>{session.type}</span>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">Topic: {session.topic}</p>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1" data-testid={`button-reschedule-${session.id}`}>
                  Reschedule
                </Button>
                <Button size="sm" className="flex-1" data-testid={`button-join-${session.id}`}>
                  <Video className="mr-1 h-3 w-3" />
                  Join
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderRequests = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">Mentorship Requests</h2>
      
      <div className="space-y-6">
        {mentorshipRequests.map((request) => (
          <Card key={request.id}>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <img src={request.image} alt={request.entrepreneur} className="w-16 h-16 rounded-full" />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-lg font-semibold" data-testid={`request-detail-${request.id}`}>{request.entrepreneur}</h4>
                      <p className="text-muted-foreground">{request.startup}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs">
                          {request.industry}
                        </span>
                        <span className="bg-secondary/20 text-secondary px-2 py-1 rounded-full text-xs">
                          {request.stage}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">{request.requestDate}</span>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-4 mb-4">
                    <h5 className="font-medium mb-2">Request Message:</h5>
                    <p className="text-sm text-muted-foreground">{request.message}</p>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button variant="outline" data-testid={`button-decline-request-${request.id}`}>
                      <XCircle className="mr-2 h-4 w-4" />
                      Decline
                    </Button>
                    <Button data-testid={`button-accept-request-${request.id}`}>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Accept & Schedule
                    </Button>
                    <Button variant="outline" data-testid={`button-message-${request.id}`}>
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="dashboard-section">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Resource Library</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button data-testid="button-add-resource">
              <BookOpen className="mr-2 h-4 w-4" />
              Add Resource
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Resource</DialogTitle>
            </DialogHeader>
            <form className="space-y-4">
              <div>
                <Label htmlFor="title">Resource Title</Label>
                <Input id="title" placeholder="Enter resource title" data-testid="input-resource-title" />
              </div>
              <div>
                <Label htmlFor="type">Resource Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="document">Document</SelectItem>
                    <SelectItem value="template">Template</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="link">External Link</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="funding">Funding</SelectItem>
                    <SelectItem value="product">Product</SelectItem>
                    <SelectItem value="team">Team</SelectItem>
                    <SelectItem value="strategy">Strategy</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe the resource..." data-testid="textarea-resource-description" />
              </div>
              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline">Cancel</Button>
                <Button type="button" data-testid="button-save-resource">Save Resource</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <Card key={resource.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold" data-testid={`resource-${resource.id}`}>{resource.title}</h4>
                <span className="bg-accent/20 text-accent px-2 py-1 rounded-full text-xs">
                  {resource.type}
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
              
              <div className="flex items-center justify-between text-sm mb-4">
                <span className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs">
                  {resource.category}
                </span>
                <span className="text-muted-foreground">
                  {resource.downloads} downloads
                </span>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1" data-testid={`button-edit-resource-${resource.id}`}>
                  Edit
                </Button>
                <Button size="sm" className="flex-1" data-testid={`button-share-resource-${resource.id}`}>
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "profile": return renderProfile();
      case "matches": return renderMatches();
      case "sessions": return renderSessions();
      case "requests": return renderRequests();
      case "resources": return renderResources();
      default: return renderOverview();
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        role="mentor"
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col">
        <header className="dashboard-header">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="mentor-welcome-message">
                Welcome, {user?.firstName}!
              </h1>
              <p className="text-muted-foreground">Guide the next generation of entrepreneurs</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-secondary/10 px-3 py-1 rounded-full">
                <User className="text-secondary mr-2 h-4 w-4" />
                <span className="font-medium" data-testid="mentor-mentees">12 Active Mentees</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                alt="Mentor profile"
                className="w-10 h-10 rounded-full"
              />
            </div>
          </div>
        </header>

        <main className="dashboard-content">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
