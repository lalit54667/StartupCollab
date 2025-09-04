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
import { dummyMatches, dummyStartups, dummyBadges, dummyComments, dummyActivity } from "@/lib/dummy-data";
import { Plus, ThumbsUp, MessageSquare, Star, Edit } from "lucide-react";

export default function EntrepreneurDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeSection, setActiveSection] = useState("overview");

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const renderOverview = () => (
    <div className="dashboard-section">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Posted Ideas" value={3} icon="lightbulb" color="primary" />
        <StatsCard title="AI Matches" value={12} icon="handshake" color="secondary" />
        <StatsCard title="Total Votes" value={47} icon="thumbs-up" color="accent" />
        <StatsCard title="Points Earned" value={user?.points || 1250} icon="star" color="purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Matches */}
        <Card>
          <CardHeader>
            <CardTitle>Recent AI Matches</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyMatches.slice(0, 2).map((match) => (
              <div key={match.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <img src={match.image} alt={match.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-medium" data-testid={`match-name-${match.id}`}>{match.name}</p>
                    <p className="text-sm text-muted-foreground">{match.type}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded-full">
                        {match.score}% Match
                      </span>
                    </div>
                  </div>
                </div>
                <Button size="sm" data-testid={`button-connect-${match.id}`}>Connect</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Latest Ideas */}
        <Card>
          <CardHeader>
            <CardTitle>Your Latest Ideas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyStartups.slice(0, 2).map((idea) => (
              <div key={idea.id} className="border border-border rounded-lg p-4">
                <h4 className="font-semibold mb-2" data-testid={`idea-title-${idea.id}`}>{idea.name}</h4>
                <p className="text-sm text-muted-foreground mb-3">{idea.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-secondary flex items-center">
                      <ThumbsUp className="mr-1 h-4 w-4" /> {idea.votes} votes
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center">
                      <MessageSquare className="mr-1 h-4 w-4" /> {idea.comments} comments
                    </span>
                  </div>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                    Active
                  </span>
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
          <CardTitle>Profile Setup</CardTitle>
          <p className="text-muted-foreground">Complete your profile to get better AI matches</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="industry">Industry Focus</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="fintech">Fintech</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="stage">Startup Stage</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="idea">Idea Stage</SelectItem>
                    <SelectItem value="mvp">MVP Development</SelectItem>
                    <SelectItem value="launch">Product Launch</SelectItem>
                    <SelectItem value="growth">Growth Stage</SelectItem>
                    <SelectItem value="scaling">Scaling</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label>Skills & Expertise</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                {["Product Development", "Marketing", "Sales", "Technology", "Finance", "Operations"].map((skill) => (
                  <label key={skill} className="flex items-center">
                    <input type="checkbox" className="rounded border-border mr-2" />
                    <span className="text-sm">{skill}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <Label htmlFor="goals">Goals & Objectives</Label>
              <Textarea
                id="goals"
                rows={4}
                placeholder="What are your main goals? What kind of support are you looking for?"
                data-testid="textarea-goals"
              />
            </div>
            
            <Button type="button" data-testid="button-update-profile">
              Update Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  const renderIdeas = () => (
    <div className="dashboard-section">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Ideas</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button data-testid="button-post-new-idea">
              <Plus className="mr-2 h-4 w-4" />
              Post New Idea
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Post New Startup Idea</DialogTitle>
            </DialogHeader>
            <form className="space-y-6">
              <div>
                <Label htmlFor="title">Idea Title</Label>
                <Input id="title" placeholder="Give your idea a catchy name" data-testid="input-idea-title" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Describe your startup idea, the problem it solves, and your solution"
                  data-testid="textarea-idea-description"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="fintech">Fintech</SelectItem>
                      <SelectItem value="ecommerce">E-commerce</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="funding">Funding Required</Label>
                  <Input id="funding" placeholder="₹10 Lakhs" data-testid="input-funding-required" />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <Button type="button" variant="outline">Cancel</Button>
                <Button type="button" data-testid="button-save-idea">Post Idea</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyStartups.map((idea) => (
          <Card key={idea.id}>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold" data-testid={`idea-card-title-${idea.id}`}>{idea.name}</h3>
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                  Active
                </span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{idea.description}</p>
              <div className="flex items-center justify-between text-sm mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-secondary flex items-center">
                    <ThumbsUp className="mr-1 h-3 w-3" /> {idea.votes}
                  </span>
                  <span className="text-muted-foreground flex items-center">
                    <MessageSquare className="mr-1 h-3 w-3" /> {idea.comments}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{idea.industry}</span>
              </div>
              <div className="text-sm text-muted-foreground mb-4">
                Funding Required: <span className="font-medium text-foreground">{idea.funding}</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="secondary" size="sm" className="flex-1" data-testid={`button-edit-idea-${idea.id}`}>
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="flex-1" data-testid={`button-view-idea-${idea.id}`}>
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderMatches = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">AI Matches</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Investor Matches */}
        <Card>
          <CardHeader>
            <CardTitle>Investor Matches</CardTitle>
            <span className="text-sm text-muted-foreground">Based on your industry and funding needs</span>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyMatches.filter(m => m.type.includes("Investor")).map((match) => (
              <div key={match.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  <img src={match.image} alt={match.name} className="w-15 h-15 rounded-full" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold" data-testid={`investor-match-${match.id}`}>{match.name}</h4>
                      <span className="bg-secondary/20 text-secondary px-2 py-1 rounded-full text-xs font-medium">
                        {match.score}% Match
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{match.type}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                      <span>Focus: {match.focus}</span>
                      <span>Ticket: {match.ticketSize}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" data-testid={`button-connect-investor-${match.id}`}>Connect</Button>
                      <Button variant="outline" size="sm" data-testid={`button-view-investor-${match.id}`}>View Profile</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Mentor Matches */}
        <Card>
          <CardHeader>
            <CardTitle>Mentor Matches</CardTitle>
            <span className="text-sm text-muted-foreground">Experts who can guide your startup journey</span>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyMatches.filter(m => m.type.includes("Mentor")).map((match) => (
              <div key={match.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  <img src={match.image} alt={match.name} className="w-15 h-15 rounded-full" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold" data-testid={`mentor-match-${match.id}`}>{match.name}</h4>
                      <span className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-medium">
                        {match.score}% Match
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{match.type}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                      <span>Expertise: {match.expertise}</span>
                      <span>Languages: {match.languages}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" data-testid={`button-request-mentorship-${match.id}`}>Request Mentorship</Button>
                      <Button variant="outline" size="sm" data-testid={`button-view-mentor-${match.id}`}>View Profile</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderFeedback = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">Feedback & Voting</h2>
      
      <div className="space-y-6">
        {dummyStartups.slice(0, 1).map((idea) => (
          <Card key={idea.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle data-testid={`feedback-idea-${idea.id}`}>{idea.name}</CardTitle>
                <div className="flex items-center space-x-4">
                  <span className="text-secondary flex items-center">
                    <ThumbsUp className="mr-1 h-4 w-4" /> {idea.votes}
                  </span>
                  <span className="text-muted-foreground flex items-center">
                    <MessageSquare className="mr-1 h-4 w-4" /> {idea.comments}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dummyComments.map((comment) => (
                  <div key={comment.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <img src={comment.image} alt={comment.author} className="w-10 h-10 rounded-full" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-sm" data-testid={`comment-author-${comment.id}`}>{comment.author}</span>
                          <span className="text-xs text-muted-foreground">{comment.role}</span>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-sm text-foreground">{comment.text}</p>
                        <button className="text-primary text-xs hover:underline mt-1" data-testid={`button-reply-${comment.id}`}>
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderRewards = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">Rewards & Achievements</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Points */}
        <div className="lg:col-span-1">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="bg-secondary/10 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <Star className="text-secondary h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2" data-testid="total-points">{user?.points || 1250}</h3>
              <p className="text-muted-foreground">Total Points</p>
              <div className="mt-4">
                <div className="bg-muted rounded-full h-2 mb-2">
                  <div className="bg-secondary h-2 rounded-full" style={{width: '75%'}} />
                </div>
                <p className="text-sm text-muted-foreground">750 points to next level</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Achievements & Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {dummyBadges.map((badge) => (
                  <div key={badge.id} className={`text-center p-4 border border-border rounded-lg ${!badge.earned ? 'opacity-50' : ''}`}>
                    <div className={`bg-${badge.color}/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2`}>
                      <i className={`${badge.icon} text-${badge.color} text-xl`} />
                    </div>
                    <h4 className="font-medium text-sm" data-testid={`badge-${badge.id}`}>{badge.name}</h4>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dummyActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center space-x-3">
                  <div className={`bg-${activity.color}/10 p-2 rounded-lg`}>
                    <i className={`${activity.icon} text-${activity.color}`} />
                  </div>
                  <div>
                    <p className="font-medium text-sm" data-testid={`activity-${activity.id}`}>{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <span className="text-secondary font-medium">{activity.points}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "profile": return renderProfile();
      case "ideas": return renderIdeas();
      case "matches": return renderMatches();
      case "feedback": return renderFeedback();
      case "rewards": return renderRewards();
      default: return renderOverview();
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        role="entrepreneur"
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col">
        <header className="dashboard-header">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="welcome-message">
                Welcome, {user?.firstName}!
              </h1>
              <p className="text-muted-foreground">Let's turn your ideas into reality</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-secondary/10 px-3 py-1 rounded-full">
                <Star className="text-secondary mr-2 h-4 w-4" />
                <span className="font-medium" data-testid="user-points">{user?.points || 1250} Points</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
                alt="User profile"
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
