import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Founder, PayNext",
      type: "Entrepreneur",
      achievement: "₹2.5Cr Raised",
      quote: "Within 2 weeks of posting my fintech startup idea, I was connected with 3 relevant investors. The AI matching is incredibly accurate - it understood my vision better than I expected.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
    },
    {
      name: "Priya Patel",
      role: "Angel Investor",
      type: "Investor",
      achievement: "15 Investments",
      quote: "As an angel investor, I was spending too much time filtering opportunities. StartupConnect's AI shows me only startups that match my investment criteria. Game changer!",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&crop=face"
    },
    {
      name: "Arjun Singh",
      role: "Ex-CTO, TechCorp",
      type: "Mentor",
      achievement: "Top Rated",
      quote: "I've mentored 50+ entrepreneurs through this platform. The matching algorithm ensures I work with founders who genuinely need my expertise. Very fulfilling experience.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face"
    }
  ];

  return (
    <section className="bg-muted py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Success Stories from Our Community
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from entrepreneurs, investors, and mentors who've built meaningful connections on our platform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">"{testimonial.quote}"</p>
              </div>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={`${testimonial.name} success story`}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <div className="font-semibold" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="flex items-center mt-1">
                    <div className={`${
                      testimonial.type === 'Entrepreneur' ? 'bg-primary/20 text-primary' :
                      testimonial.type === 'Investor' ? 'bg-secondary/20 text-secondary' :
                      'bg-accent/20 text-accent'
                    } px-2 py-1 rounded-full text-xs`}>
                      {testimonial.type}
                    </div>
                    <div className="bg-secondary/20 text-secondary px-2 py-1 rounded-full text-xs ml-2">
                      {testimonial.achievement}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="mt-16 text-center">
          <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
            <h3 className="text-2xl font-bold mb-8">Platform Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2" data-testid="impact-matches">2,500+</div>
                <div className="text-muted-foreground text-sm">Successful Matches</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-2" data-testid="impact-funding">₹150Cr+</div>
                <div className="text-muted-foreground text-sm">Funding Facilitated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-2" data-testid="impact-startups">750+</div>
                <div className="text-muted-foreground text-sm">Startups Funded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-500 mb-2" data-testid="impact-satisfaction">95%</div>
                <div className="text-muted-foreground text-sm">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
