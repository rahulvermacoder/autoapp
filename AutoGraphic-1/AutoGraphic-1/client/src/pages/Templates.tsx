import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Instagram, Facebook, Linkedin, Twitter, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import type { Template } from "@shared/schema";

const platformIcons: Record<string, typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  twitter: Twitter,
};

const filters = [
  { value: "all", label: "All" },
  { value: "instagram", label: "Instagram", icon: Instagram },
  { value: "facebook", label: "Facebook", icon: Facebook },
  { value: "linkedin", label: "LinkedIn", icon: Linkedin },
  { value: "twitter", label: "Twitter", icon: Twitter },
];

export default function Templates() {
  const [, setLocation] = useLocation();
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: templates, isLoading } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const filteredTemplates =
    activeFilter === "all"
      ? templates || []
      : templates?.filter((t) => t.platform === activeFilter) || [];

  const handleSelectTemplate = (templateId: string) => {
    setLocation(`/editor/${templateId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            <Link href="/">
              <Button variant="ghost" className="gap-2" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center space-y-4 mb-12">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground">
              Choose Your Template
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select a professionally designed template to customize for your brand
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

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="aspect-square w-full" />
                  <div className="p-4">
                    <Skeleton className="h-6 w-32" />
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredTemplates.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No templates found</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => {
                const PlatformIcon = platformIcons[template.platform] || Instagram;
                return (
                  <Card
                    key={template.id}
                    className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all"
                    data-testid={`card-template-${template.id}`}
                    onClick={() => handleSelectTemplate(template.id)}
                  >
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img
                        src={template.thumbnailUrl}
                        alt={template.name}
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
                    <div className="p-4 space-y-2">
                      <h3 className="font-semibold text-foreground">{template.name}</h3>
                      <Badge variant="outline">{template.category}</Badge>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
