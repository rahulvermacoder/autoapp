import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";

const benefits = [
  "No credit card required",
  "Cancel anytime",
  "100+ templates included",
];

export default function CTASection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-background"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground">
              Ready to Elevate Your Social Media?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of small business owners creating stunning graphics every day
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="gap-2" data-testid="button-cta-start">
              Start Creating Free
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" data-testid="button-cta-demo">
              Watch Demo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {benefits.map((benefit, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="gap-1.5 px-3 py-1.5"
                data-testid={`badge-benefit-${index}`}
              >
                <Check className="h-3 w-3" />
                {benefit}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
