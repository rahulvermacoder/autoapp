import { Card } from "@/components/ui/card";
import editorMockup from "@assets/generated_images/Design_editor_interface_mockup_3915347d.png";
import { Search, PenTool, Share2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose Template",
    description: "Browse our library and select a template that matches your brand and message",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Customize Content",
    description: "Edit text, upload your logo, adjust colors, and make it uniquely yours",
  },
  {
    number: "03",
    icon: Share2,
    title: "Export & Share",
    description: "Download in the perfect size for your platform and start posting",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Create Graphics in 3 Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From idea to polished post in minutes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative" data-testid={`step-${index}`}>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-border -translate-x-1/2 z-0" />
                )}
                <Card className="p-6 space-y-4 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="text-4xl font-display font-bold text-muted-foreground/20">
                        {step.number}
                      </div>
                      <h3 className="font-semibold text-xl text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        <div className="rounded-lg overflow-hidden shadow-2xl">
          <img
            src={editorMockup}
            alt="Design editor interface"
            className="w-full h-auto"
            data-testid="img-editor-mockup"
          />
        </div>
      </div>
    </section>
  );
}
