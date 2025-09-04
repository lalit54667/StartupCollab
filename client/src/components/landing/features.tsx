import { Brain, Lightbulb, GraduationCap, Trophy, Languages, BarChart3 } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Matching",
      description: "Our advanced algorithms analyze compatibility based on industry, stage, investment thesis, and personality traits.",
      benefits: [
        "Smart investor-startup matching",
        "Mentor-entrepreneur pairing",
        "Compatibility scoring"
      ],
      color: "primary"
    },
    {
      icon: Lightbulb,
      title: "Idea Pitching Platform",
      description: "Present your startup ideas with rich media, get community feedback, and attract potential investors.",
      benefits: [
        "Rich media presentations",
        "Community voting system",
        "Investor discovery"
      ],
      color: "accent"
    },
    {
      icon: GraduationCap,
      title: "Expert Mentorship",
      description: "Connect with industry veterans who can guide you through challenges and accelerate your growth.",
      benefits: [
        "1:1 mentorship sessions",
        "Group workshops",
        "Resource library"
      ],
      color: "secondary"
    },
    {
      icon: Trophy,
      title: "Gamified Experience",
      description: "Earn points, unlock badges, and climb leaderboards as you engage with the startup community.",
      benefits: [
        "Achievement badges",
        "Community leaderboards",
        "Rewards program"
      ],
      color: "purple-500"
    },
    {
      icon: Languages,
      title: "Regional Language Support",
      description: "Break language barriers with support for Hindi, Tamil, Telugu, Bengali, and 8 other Indian languages.",
      benefits: [
        "12 Indian languages",
        "AI translation",
        "Localized content"
      ],
      color: "orange-500"
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Track your progress, analyze market trends, and make data-driven decisions for your startup.",
      benefits: [
        "Performance metrics",
        "Market insights",
        "Growth tracking"
      ],
      color: "blue-500"
    }
  ];

  return (
    <section id="features" className="bg-muted py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Powerful Features for Every Stakeholder
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform combines cutting-edge AI with deep market insights to create meaningful connections
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="feature-card">
                <div className={`bg-${feature.color}/10 p-4 rounded-lg w-fit mb-6`}>
                  <IconComponent className={`text-${feature.color} h-8 w-8`} />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
