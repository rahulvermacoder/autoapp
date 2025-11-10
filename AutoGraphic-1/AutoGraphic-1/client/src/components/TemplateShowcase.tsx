import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import coffeeTemplate from "@assets/generated_images/Coffee_shop_Instagram_template_eeaa828d.png";
import fitnessTemplate from "@assets/generated_images/Fitness_gym_Instagram_template_7bb4d78e.png";
import realEstateTemplate from "@assets/generated_images/Real_estate_Instagram_template_e9d802ea.png";
import retailTemplate from "@assets/generated_images/Retail_sale_Instagram_template_148be7d7.png";
import linkedinTemplate from "@assets/generated_images/LinkedIn_business_template_a1d5a2e0.png";

const templates = [
  {
    id: 1,
    image: coffeeTemplate,
    platform: "instagram",
    category: "Food & Beverage",
    icon: Instagram,
  },
  {
    id: 2,
    image: fitnessTemplate,
    platform: "instagram",
    category: "Fitness & Wellness",
    icon: Instagram,
  },
  {
    id: 3,
    image: realEstateTemplate,
    platform: "instagram",
    category: "Real Estate",
    icon: Instagram,
  },
  {
    id: 4,
    image: retailTemplate,
    platform: "instagram",
    category: "Retail & E-commerce",
    icon: Instagram,
  },
  {
    id: 5,
    image: linkedinTemplate,
    platform: "linkedin",
    category: "Business & Coaching",
    icon: Linkedin,
  },
  {
    id: 6,
    image: coffeeTemplate,
    platform: "facebook",
    category: "Food & Beverage",
    icon: Facebook,
  },
];

const filters = [
  { value: "all", label: "All" },
  { value: "instagram", label: "Instagram", icon: Instagram },
  { value: "facebook", label: "Facebook", icon: Facebook },
  { value: "linkedin", label: "LinkedIn", icon: Linkedin },
  { value: "twitter", label: "Twitter", icon: Twitter },
];

export default function TemplateShowcase() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTemplates =
    activeFilter === "all"
      ? templates
      : templates.filter((t) => t.platform === activeFilter);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Professional Templates for Every Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our library of stunning templates designed for various industries and platforms
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <Button
                key={filter.value}
                variant={activeFilter === filter.value ? "default" : "outline"}
                onClick={() => setActiveFilter(filter.value)}
                className="gap-2"
                data-testid={`button-filter-${filter.value}`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {filter.label}
              </Button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => {
            const PlatformIcon = template.icon;
            return (
              <Card
                key={template.id}
                className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all"
                data-testid={`card-template-${template.id}`}
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={template.image}
                    alt={template.category}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="gap-1.5">
                      <PlatformIcon className="h-3 w-3" />
                      {template.platform.charAt(0).toUpperCase() + template.platform.slice(1)}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button data-testid={`button-use-template-${template.id}`}>
                      Use Template
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <Badge variant="outline">{template.category}</Badge>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" data-testid="button-view-all-templates">
            View All Templates
          </Button>
        </div>
      </div>
    </section>
  );
}
