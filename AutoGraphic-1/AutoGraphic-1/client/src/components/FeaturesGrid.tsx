import { Card } from "@/components/ui/card";
import { Wand2, MousePointer2, Palette, Download, Layout, Sparkles } from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI Text Generation",
    description: "Let AI craft engaging captions and headlines that resonate with your audience",
  },
  {
    icon: MousePointer2,
    title: "Drag & Drop Editor",
    description: "Intuitive interface makes customization effortless, no learning curve required",
  },
  {
    icon: Palette,
    title: "Brand Kit",
    description: "Save your brand colors, fonts, and logo for consistent, professional designs",
  },
  {
    icon: Download,
    title: "One-Click Export",
    description: "Download your graphics instantly in the perfect format for any platform",
  },
  {
    icon: Layout,
    title: "Multi-Platform Sizing",
    description: "Automatically resize for Instagram, Facebook, LinkedIn, and Twitter",
  },
  {
    icon: Sparkles,
    title: "Template Library",
    description: "100+ professionally designed templates across all major industries",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed specifically for busy small business owners
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 space-y-4 hover-elevate transition-all"
                data-testid={`card-feature-${index}`}
              >
                <div className="inline-flex p-3 bg-primary/10 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
