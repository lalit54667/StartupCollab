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
import { dummyStartups, dummyMatches } from "@/lib/dummy-data";
import { Search, Filter, Bookmark, TrendingUp, DollarSign, BarChart3 } from "lucide-react";

export default function InvestorDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeSection, setActiveSection] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const portfolioCompanies = [
    {
      id: "1",
      name: "FoodTech Solutions",
      description: "Cloud kitchen aggregation platform",
      investment: "₹25L",
      currentValuation: "₹8.5Cr",
      growth: "+45%",
      growthColor: "text-green-600"
    },
    {
      id: "2", 
      name: "EduTech Regional",
      description: "Regional language learning platform",
      investment: "₹40L",
      currentValuation: "₹12Cr",
      growth: "+32%",
      growthColor: "text-green-600"
    },
    {
      id: "3",
      name: "AgriTech IoT",
      description: "Smart farming sensors and analytics",
      investment: "₹60L",
      currentValuation: "₹15Cr",
      growth: "+18%",
      growthColor: "text-amber-600"
    }
  ];

  const filteredStartups = dummyStartups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === "all" || startup.industry.toLowerCase().includes(selectedIndustry.toLowerCase());
    const matchesStage = selectedStage === "all" || startup.stage.toLowerCase().includes(selectedStage.toLowerCase());
    
    return matchesSearch && matchesIndustry && matchesStage;
  });

  const renderOverview = () => (
    <div className="dashboard-section">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Portfolio Companies" value={15} icon="briefcase" color="primary" />
        <StatsCard title="Total Invested" value="₹8.5Cr" icon="dollar-sign" color="secondary" />
        <StatsCard title="AI Matches" value={28} icon="brain" color="accent" />
        <StatsCard title="Success Rate" value="73%" icon="trophy" color="green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* New Startup Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>New Startup Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {dummyStartups.slice(0, 2).map((startup) => (
              <div key={startup.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold" data-testid={`recommendation-${startup.id}`}>{startup.name}</h4>
                  <span className="bg-secondary/20 text-secondary px-2 py-1 rounded-full text-xs font-medium">
                    {startup.matchScore}% Match
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{startup.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="space-y-1">
                    <div className="text-muted-foreground">
                      Funding: <span className="font-medium text-foreground">{startup.funding}</span>
                    </div>
                    <div className="text-muted-foreground">
                      Stage: <span>{startup.stage}</span>
                    </div>
                  </div>
                  <div className="space-x-2">
                    <Button variant="secondary" size="sm" data-testid={`button-shortlist-${startup.id}`}>
                      Shortlist
                    </Button>
                    <Button size="sm" data-testid={`button-view-startup-${startup.id}`}>
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Portfolio Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Highlights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {portfolioCompanies.map((company) => (
              <div key={company.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold" data-testid={`portfolio-${company.id}`}>{company.name}</h4>
                  <span className={`${company.growthColor} text-sm font-medium`}>{company.growth} Growth</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{company.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Investment: {company.investment}</span>
                  <span className="text-muted-foreground">Current Valuation: {company.currentValuation}</span>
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
          <CardTitle>Investment Profile & Preferences</CardTitle>
          <p className="text-muted-foreground">Update your preferences to receive better AI-powered startup recommendations</p>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Investment Focus Areas</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["Technology", "Healthcare", "Fintech", "Education", "E-commerce", "Agriculture"].map((focus) => (
                    <label key={focus} className="flex items-center">
                      <input type="checkbox" className="rounded border-border mr-2" />
                      <span className="text-sm">{focus}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Preferred Startup Stage</Label>
                <div className="space-y-2 mt-2">
                  {["Idea Stage", "MVP Development", "Product Launch", "Growth Stage"].map((stage) => (
                    <label key={stage} className="flex items-center">
                      <input type="checkbox" className="rounded border-border mr-2" />
                      <span className="text-sm">{stage}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="investmentSize">Typical Investment Size</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1l-10l">₹1L - ₹10L</SelectItem>
                    <SelectItem value="10l-50l">₹10L - ₹50L</SelectItem>
                    <SelectItem value="50l-2cr">₹50L - ₹2Cr</SelectItem>
                    <SelectItem value="2cr-10cr">₹2Cr - ₹10Cr</SelectItem>
                    <SelectItem value="10cr+">₹10Cr+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="geoPreference">Geographic Preference</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-india">All India</SelectItem>
                    <SelectItem value="mumbai">Mumbai & Maharashtra</SelectItem>
                    <SelectItem value="bangalore">Bangalore & Karnataka</SelectItem>
                    <SelectItem value="delhi">Delhi NCR</SelectItem>
                    <SelectItem value="chennai">Chennai & Tamil Nadu</SelectItem>
                    <SelectItem value="hyderabad">Hyderabad & Telangana</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="criteria">Investment Criteria & Notes</Label>
              <Textarea
                id="criteria"
                rows={4}
                placeholder="Describe your investment philosophy, deal breakers, and what you look for in startups..."
                data-testid="textarea-investment-criteria"
              />
            </div>
            
            <Button type="button" data-testid="button-update-investor-profile">
              Update Investment Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  const renderBrowse = () => (
    <div className="dashboard-section">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters */}
        <div className="lg:w-1/4">
          <Card>
            <CardHeader>
              <CardTitle>Filter Startups</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="search"
                    placeholder="Search startups..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-startups"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="industry">Industry</Label>
                <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Industries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="fintech">Fintech</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="stage">Stage</Label>
                <Select value={selectedStage} onValueChange={setSelectedStage}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Stages" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Stages</SelectItem>
                    <SelectItem value="idea">Idea Stage</SelectItem>
                    <SelectItem value="mvp">MVP Development</SelectItem>
                    <SelectItem value="launch">Product Launch</SelectItem>
                    <SelectItem value="growth">Growth Stage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button className="w-full" data-testid="button-apply-filters">
                <Filter className="mr-2 h-4 w-4" />
                Apply Filters
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Startup Listings */}
        <div className="lg:w-3/4">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Available Startups ({filteredStartups.length})</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Select defaultValue="latest">
                  <SelectTrigger className="w-auto">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="funding">Funding Amount</SelectItem>
                    <SelectItem value="match">Match Score</SelectItem>
                    <SelectItem value="stage">Stage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {filteredStartups.map((startup) => (
              <Card key={startup.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold" data-testid={`startup-name-${startup.id}`}>{startup.name}</h3>
                        <span className="bg-secondary/20 text-secondary px-2 py-1 rounded-full text-xs font-medium">
                          {startup.matchScore}% Match
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-3">{startup.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Industry:</span>
                          <div className="font-medium">{startup.industry}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Stage:</span>
                          <div className="font-medium">{startup.stage}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Funding:</span>
                          <div className="font-medium">{startup.funding}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <div className="font-medium">{startup.location}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Founder: {startup.founder}</span>
                      <span className="flex items-center">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        {startup.votes} votes
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" data-testid={`button-shortlist-startup-${startup.id}`}>
                        <Bookmark className="mr-1 h-3 w-3" />
                        Shortlist
                      </Button>
                      <Button size="sm" data-testid={`button-connect-startup-${startup.id}`}>
                        Connect
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderMatches = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">AI-Suggested Startups</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dummyStartups.map((startup) => (
          <Card key={startup.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold" data-testid={`ai-match-${startup.id}`}>{startup.name}</h3>
                <span className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-medium">
                  {startup.matchScore}% Match
                </span>
              </div>
              <p className="text-muted-foreground mb-4">{startup.description}</p>
              
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Industry:</span>
                  <span className="font-medium">{startup.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Stage:</span>
                  <span className="font-medium">{startup.stage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funding Required:</span>
                  <span className="font-medium">{startup.funding}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium">{startup.location}</span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1" data-testid={`button-pass-${startup.id}`}>
                  Pass
                </Button>
                <Button size="sm" className="flex-1" data-testid={`button-interested-${startup.id}`}>
                  Interested
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderShortlist = () => (
    <div className="dashboard-section">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Shortlisted Startups</h2>
        <div className="text-sm text-muted-foreground">
          {dummyStartups.length} startups shortlisted
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyStartups.map((startup) => (
          <Card key={startup.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold" data-testid={`shortlisted-${startup.id}`}>{startup.name}</h3>
                <Button variant="ghost" size="sm" data-testid={`button-remove-shortlist-${startup.id}`}>
                  <Bookmark className="h-4 w-4 fill-current" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{startup.description}</p>
              
              <div className="space-y-1 text-xs mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funding:</span>
                  <span>{startup.funding}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Stage:</span>
                  <span>{startup.stage}</span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1" data-testid={`button-view-details-${startup.id}`}>
                  View Details
                </Button>
                <Button size="sm" className="flex-1" data-testid={`button-schedule-meeting-${startup.id}`}>
                  Schedule Meeting
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderPortfolio = () => (
    <div className="dashboard-section">
      <h2 className="text-2xl font-bold mb-6">Investment Portfolio</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioCompanies.map((company) => (
          <Card key={company.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold" data-testid={`portfolio-company-${company.id}`}>{company.name}</h3>
                <span className={`${company.growthColor} text-sm font-medium`}>
                  {company.growth}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{company.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Investment:</span>
                  <span className="font-medium">{company.investment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current Valuation:</span>
                  <span className="font-medium">{company.currentValuation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Growth:</span>
                  <span className={`font-medium ${company.growthColor}`}>{company.growth}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-portfolio-${company.id}`}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Analytics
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
      case "browse": return renderBrowse();
      case "matches": return renderMatches();
      case "shortlist": return renderShortlist();
      case "portfolio": return renderPortfolio();
      default: return renderOverview();
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        role="investor"
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col">
        <header className="dashboard-header">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="investor-welcome-message">
                Welcome, {user?.firstName}!
              </h1>
              <p className="text-muted-foreground">Discover promising startups and investment opportunities</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-secondary/10 px-3 py-1 rounded-full">
                <BarChart3 className="text-secondary mr-2 h-4 w-4" />
                <span className="font-medium" data-testid="investor-investments">15 Investments</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop&crop=face"
                alt="Investor profile"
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
