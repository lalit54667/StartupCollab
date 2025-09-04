import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Ready to Transform Your Startup Journey?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of entrepreneurs, investors, and mentors who are building the future of Indian startups
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth">
            <Button 
              variant="secondary"
              size="lg"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 text-lg"
              data-testid="button-get-started-cta"
            >
              Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3 text-lg"
            data-testid="button-schedule-demo"
          >
            Schedule Demo <Calendar className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
