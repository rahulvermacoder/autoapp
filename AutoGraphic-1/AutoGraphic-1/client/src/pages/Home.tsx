import { Link } from "wouter";
import Hero from "@/components/Hero";
import TemplateShowcase from "@/components/TemplateShowcase";
import FeaturesGrid from "@/components/FeaturesGrid";
import HowItWorks from "@/components/HowItWorks";
import CTASection from "@/components/CTASection";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Palette } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            <Link href="/">
              <a className="flex items-center gap-2 cursor-pointer">
                <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                  <Palette className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-display font-bold text-xl text-foreground">
                  GraphicFlow
                </span>
              </a>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <a 
                href="#templates" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-templates"
              >
                Templates
              </a>
              <a 
                href="#features" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-features"
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-how-it-works"
              >
                How It Works
              </a>
            </nav>
            
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="ghost" data-testid="button-sign-in">
                Sign In
              </Button>
              <Link href="/templates">
                <Button data-testid="button-get-started">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <div id="templates">
          <TemplateShowcase />
        </div>
        <div id="features">
          <FeaturesGrid />
        </div>
        <div id="how-it-works">
          <HowItWorks />
        </div>
        <CTASection />
      </main>

      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 max-w-7xl py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                  <Palette className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-display font-bold text-lg text-foreground">
                  GraphicFlow
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional social media graphics made simple for small businesses
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 GraphicFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
