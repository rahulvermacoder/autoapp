import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTemplateSchema, insertDesignSchema, insertBrandKitSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize database with sample templates
  app.post("/api/init", async (req, res) => {
    try {
      const existingTemplates = await storage.getAllTemplates();
      
      if (existingTemplates.length > 0) {
        return res.json({ message: "Database already initialized", count: existingTemplates.length });
      }

      const sampleTemplates = [
        {
          name: "Coffee Shop Special",
          category: "Food & Beverage",
          platform: "instagram",
          thumbnailUrl: "/generated_images/Coffee_shop_Instagram_template_eeaa828d.png",
          width: 1080,
          height: 1080,
          canvasData: {
            objects: [
              { type: "image", src: "/generated_images/Coffee_shop_Instagram_template_eeaa828d.png", width: 1080, height: 1080, left: 0, top: 0 },
              { type: "text", text: "Fresh Brew Daily", fontSize: 64, fontFamily: "Plus Jakarta Sans", fill: "#3b2414", left: 100, top: 450, fontWeight: "bold" }
            ]
          }
        },
        {
          name: "Fitness Motivation",
          category: "Fitness & Wellness",
          platform: "instagram",
          thumbnailUrl: "/generated_images/Fitness_gym_Instagram_template_7bb4d78e.png",
          width: 1080,
          height: 1080,
          canvasData: {
            objects: [
              { type: "image", src: "/generated_images/Fitness_gym_Instagram_template_7bb4d78e.png", width: 1080, height: 1080, left: 0, top: 0 },
              { type: "text", text: "Transform Your Body", fontSize: 60, fontFamily: "Plus Jakarta Sans", fill: "#ff6b35", left: 100, top: 500, fontWeight: "bold" }
            ]
          }
        },
        {
          name: "Real Estate Listing",
          category: "Real Estate",
          platform: "instagram",
          thumbnailUrl: "/generated_images/Real_estate_Instagram_template_e9d802ea.png",
          width: 1080,
          height: 1080,
          canvasData: {
            objects: [
              { type: "image", src: "/generated_images/Real_estate_Instagram_template_e9d802ea.png", width: 1080, height: 1080, left: 0, top: 0 },
              { type: "text", text: "Dream Home Awaits", fontSize: 56, fontFamily: "Plus Jakarta Sans", fill: "#1e3a8a", left: 100, top: 480, fontWeight: "bold" }
            ]
          }
        },
        {
          name: "Retail Sale",
          category: "Retail & E-commerce",
          platform: "instagram",
          thumbnailUrl: "/generated_images/Retail_sale_Instagram_template_148be7d7.png",
          width: 1080,
          height: 1080,
          canvasData: {
            objects: [
              { type: "image", src: "/generated_images/Retail_sale_Instagram_template_148be7d7.png", width: 1080, height: 1080, left: 0, top: 0 },
              { type: "text", text: "Big Sale 50% Off", fontSize: 68, fontFamily: "Plus Jakarta Sans", fill: "#ec4899", left: 100, top: 450, fontWeight: "bold" }
            ]
          }
        },
        {
          name: "Business Coaching",
          category: "Business & Coaching",
          platform: "linkedin",
          thumbnailUrl: "/generated_images/LinkedIn_business_template_a1d5a2e0.png",
          width: 1080,
          height: 1080,
          canvasData: {
            objects: [
              { type: "image", src: "/generated_images/LinkedIn_business_template_a1d5a2e0.png", width: 1080, height: 1080, left: 0, top: 0 },
              { type: "text", text: "Unlock Your Potential", fontSize: 54, fontFamily: "Plus Jakarta Sans", fill: "#1e40af", left: 100, top: 500, fontWeight: "bold" }
            ]
          }
        }
      ];

      for (const template of sampleTemplates) {
        await storage.createTemplate(template);
      }

      res.json({ message: "Database initialized successfully", count: sampleTemplates.length });
    } catch (error) {
      console.error("Error initializing database:", error);
      res.status(500).json({ error: "Failed to initialize database" });
    }
  });

  // Templates
  app.get("/api/templates", async (req, res) => {
    try {
      const { platform, category } = req.query;
      
      let templates;
      if (platform && typeof platform === "string") {
        templates = await storage.getTemplatesByPlatform(platform);
      } else if (category && typeof category === "string") {
        templates = await storage.getTemplatesByCategory(category);
      } else {
        templates = await storage.getAllTemplates();
      }
      
      res.json(templates);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ error: "Failed to fetch templates" });
    }
  });

  app.get("/api/templates/:id", async (req, res) => {
    try {
      const template = await storage.getTemplateById(req.params.id);
      if (!template) {
        return res.status(404).json({ error: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch template" });
    }
  });

  app.post("/api/templates", async (req, res) => {
    try {
      const result = insertTemplateSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromError(result.error).toString() });
      }
      const template = await storage.createTemplate(result.data);
      res.status(201).json(template);
    } catch (error) {
      res.status(500).json({ error: "Failed to create template" });
    }
  });

  // Designs
  app.get("/api/designs", async (req, res) => {
    try {
      const designs = await storage.getAllDesigns();
      res.json(designs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch designs" });
    }
  });

  app.get("/api/designs/:id", async (req, res) => {
    try {
      const design = await storage.getDesignById(req.params.id);
      if (!design) {
        return res.status(404).json({ error: "Design not found" });
      }
      res.json(design);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch design" });
    }
  });

  app.post("/api/designs", async (req, res) => {
    try {
      const result = insertDesignSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromError(result.error).toString() });
      }
      const design = await storage.createDesign(result.data);
      res.status(201).json(design);
    } catch (error) {
      res.status(500).json({ error: "Failed to create design" });
    }
  });

  app.patch("/api/designs/:id", async (req, res) => {
    try {
      const design = await storage.updateDesign(req.params.id, req.body);
      if (!design) {
        return res.status(404).json({ error: "Design not found" });
      }
      res.json(design);
    } catch (error) {
      res.status(500).json({ error: "Failed to update design" });
    }
  });

  app.delete("/api/designs/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteDesign(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Design not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete design" });
    }
  });

  // Brand Kits
  app.get("/api/brand-kits", async (req, res) => {
    try {
      const brandKits = await storage.getAllBrandKits();
      res.json(brandKits);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch brand kits" });
    }
  });

  app.get("/api/brand-kits/:id", async (req, res) => {
    try {
      const brandKit = await storage.getBrandKitById(req.params.id);
      if (!brandKit) {
        return res.status(404).json({ error: "Brand kit not found" });
      }
      res.json(brandKit);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch brand kit" });
    }
  });

  app.post("/api/brand-kits", async (req, res) => {
    try {
      const result = insertBrandKitSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromError(result.error).toString() });
      }
      const brandKit = await storage.createBrandKit(result.data);
      res.status(201).json(brandKit);
    } catch (error) {
      res.status(500).json({ error: "Failed to create brand kit" });
    }
  });

  app.patch("/api/brand-kits/:id", async (req, res) => {
    try {
      const brandKit = await storage.updateBrandKit(req.params.id, req.body);
      if (!brandKit) {
        return res.status(404).json({ error: "Brand kit not found" });
      }
      res.json(brandKit);
    } catch (error) {
      res.status(500).json({ error: "Failed to update brand kit" });
    }
  });

  app.delete("/api/brand-kits/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBrandKit(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Brand kit not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete brand kit" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
