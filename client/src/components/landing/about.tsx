import { Target, Eye, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Empowering India's Startup Ecosystem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're building the bridge between brilliant ideas and the resources they need to thrive. 
            Our AI-powered platform understands the unique challenges of the Indian startup landscape.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Modern office space with startup teams collaborating"
              className="rounded-xl shadow-lg w-full"
            />
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Target className="text-primary h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To democratize access to funding and mentorship for every entrepreneur in India, 
                  regardless of their background or location.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-secondary/10 p-3 rounded-lg">
                <Eye className="text-secondary h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  To create a thriving startup ecosystem where innovative ideas get the support 
                  they need to transform into successful businesses.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Heart className="text-accent h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Our Values</h3>
                <p className="text-muted-foreground">
                  Transparency, innovation, inclusivity, and a commitment to building 
                  sustainable business relationships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
