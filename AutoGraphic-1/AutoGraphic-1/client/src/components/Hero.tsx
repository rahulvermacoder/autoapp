import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Small_business_owners_collaborating_64a15626.png";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">No design skills needed</span>
            </div>
            
            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-tight text-foreground">
              Create Beautiful Graphics in Minutes
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Professional social media graphics for your small business. Choose a template, customize it, and export in seconds.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/templates">
                <Button 
                  size="lg" 
                  className="gap-2"
                  data-testid="button-start-creating"
                >
                  Start Creating Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/templates">
                <Button 
                  size="lg" 
                  variant="outline"
                  data-testid="button-see-templates"
                >
                  See Templates
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-6 pt-4">
              <div className="text-sm text-muted-foreground">
                <div className="font-semibold text-foreground text-lg">50,000+</div>
                <div>Small businesses trust us</div>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div className="text-sm text-muted-foreground">
                <div className="font-semibold text-foreground text-lg">100+</div>
                <div>Professional templates</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Small business owners creating graphics"
                className="w-full h-auto"
                data-testid="img-hero"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
