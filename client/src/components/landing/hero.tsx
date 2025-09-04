import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Connecting Entrepreneurs, <br />
            <span className="text-primary">Investors & Mentors</span> <br />
            <span className="text-secondary">with AI</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            India's first AI-powered platform that matches startups with the right investors and mentors. 
            Turn your ideas into successful ventures with smart connections and expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/auth">
              <Button size="lg" className="text-lg px-8 py-3" data-testid="button-start-journey">
                Start Your Journey <Rocket className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3" data-testid="button-watch-demo">
              Watch Demo <Play className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="mt-12 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600"
              alt="Team collaboration and networking"
              className="rounded-2xl shadow-2xl max-w-4xl w-full"
            />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto mt-20">
        <div className="bg-card py-16 px-8 rounded-2xl border border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-entrepreneurs">10K+</div>
              <div className="text-muted-foreground">Entrepreneurs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2" data-testid="stat-investors">2.5K+</div>
              <div className="text-muted-foreground">Investors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2" data-testid="stat-mentors">5K+</div>
              <div className="text-muted-foreground">Mentors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground mb-2" data-testid="stat-funding">₹500Cr+</div>
              <div className="text-muted-foreground">Funding Raised</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
