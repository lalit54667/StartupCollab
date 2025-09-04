interface SidebarProps {
  role: string;
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ role, activeSection, onSectionChange, onLogout }: SidebarProps) {
  const entrepreneurLinks = [
    { id: "overview", label: "Overview", icon: "chart-pie" },
    { id: "profile", label: "Profile", icon: "user" },
    { id: "ideas", label: "My Ideas", icon: "lightbulb" },
    { id: "matches", label: "AI Matches", icon: "handshake" },
    { id: "feedback", label: "Feedback & Votes", icon: "comments" },
    { id: "rewards", label: "Rewards", icon: "trophy" },
  ];

  const investorLinks = [
    { id: "overview", label: "Overview", icon: "chart-pie" },
    { id: "profile", label: "Profile", icon: "user" },
    { id: "browse", label: "Browse Startups", icon: "search" },
    { id: "matches", label: "AI Suggestions", icon: "brain" },
    { id: "shortlist", label: "Shortlisted", icon: "bookmark" },
    { id: "portfolio", label: "Portfolio", icon: "briefcase" },
  ];

  const mentorLinks = [
    { id: "overview", label: "Overview", icon: "chart-pie" },
    { id: "profile", label: "Profile", icon: "user" },
    { id: "matches", label: "AI Matches", icon: "brain" },
    { id: "sessions", label: "Sessions", icon: "calendar" },
    { id: "requests", label: "Requests", icon: "inbox" },
    { id: "resources", label: "Resources", icon: "book" },
  ];

  const getLinks = () => {
    switch (role) {
      case "investor": return investorLinks;
      case "mentor": return mentorLinks;
      default: return entrepreneurLinks;
    }
  };

  const links = getLinks();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="text-xl font-bold text-primary">StartupConnect</h2>
        <div className="text-sm text-muted-foreground capitalize">{role} Dashboard</div>
      </div>
      
      <nav className="sidebar-nav">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => onSectionChange(link.id)}
            className={`sidebar-link w-full text-left ${
              activeSection === link.id ? "active" : ""
            }`}
            data-testid={`nav-${link.id}`}
          >
            <i className={`fas fa-${link.icon} mr-3`} />
            {link.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button 
          className="btn-outline w-full text-sm"
          onClick={onLogout}
          data-testid="button-logout"
        >
          <i className="fas fa-sign-out-alt mr-2" />
          Logout
        </button>
      </div>
    </div>
  );
}
