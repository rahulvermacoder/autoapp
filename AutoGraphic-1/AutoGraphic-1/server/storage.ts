import { db } from "@db";
import { eq } from "drizzle-orm";
import {
  type Template,
  type InsertTemplate,
  type Design,
  type InsertDesign,
  type BrandKit,
  type InsertBrandKit,
  templates,
  designs,
  brandKits,
} from "@shared/schema";

export interface IStorage {
  // Templates
  getAllTemplates(): Promise<Template[]>;
  getTemplateById(id: string): Promise<Template | undefined>;
  getTemplatesByPlatform(platform: string): Promise<Template[]>;
  getTemplatesByCategory(category: string): Promise<Template[]>;
  createTemplate(template: InsertTemplate): Promise<Template>;

  // Designs
  getAllDesigns(): Promise<Design[]>;
  getDesignById(id: string): Promise<Design | undefined>;
  createDesign(design: InsertDesign): Promise<Design>;
  updateDesign(id: string, design: Partial<InsertDesign>): Promise<Design | undefined>;
  deleteDesign(id: string): Promise<boolean>;

  // Brand Kits
  getAllBrandKits(): Promise<BrandKit[]>;
  getBrandKitById(id: string): Promise<BrandKit | undefined>;
  createBrandKit(brandKit: InsertBrandKit): Promise<BrandKit>;
  updateBrandKit(id: string, brandKit: Partial<InsertBrandKit>): Promise<BrandKit | undefined>;
  deleteBrandKit(id: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  // Templates
  async getAllTemplates(): Promise<Template[]> {
    return await db.select().from(templates);
  }

  async getTemplateById(id: string): Promise<Template | undefined> {
    const result = await db.select().from(templates).where(eq(templates.id, id));
    return result[0];
  }

  async getTemplatesByPlatform(platform: string): Promise<Template[]> {
    return await db.select().from(templates).where(eq(templates.platform, platform));
  }

  async getTemplatesByCategory(category: string): Promise<Template[]> {
    return await db.select().from(templates).where(eq(templates.category, category));
  }

  async createTemplate(template: InsertTemplate): Promise<Template> {
    const result = await db.insert(templates).values(template).returning();
    return result[0];
  }

  // Designs
  async getAllDesigns(): Promise<Design[]> {
    return await db.select().from(designs);
  }

  async getDesignById(id: string): Promise<Design | undefined> {
    const result = await db.select().from(designs).where(eq(designs.id, id));
    return result[0];
  }

  async createDesign(design: InsertDesign): Promise<Design> {
    const result = await db.insert(designs).values(design).returning();
    return result[0];
  }

  async updateDesign(id: string, design: Partial<InsertDesign>): Promise<Design | undefined> {
    const result = await db
      .update(designs)
      .set({ ...design, updatedAt: new Date() })
      .where(eq(designs.id, id))
      .returning();
    return result[0];
  }

  async deleteDesign(id: string): Promise<boolean> {
    const result = await db.delete(designs).where(eq(designs.id, id)).returning();
    return result.length > 0;
  }

  // Brand Kits
  async getAllBrandKits(): Promise<BrandKit[]> {
    return await db.select().from(brandKits);
  }

  async getBrandKitById(id: string): Promise<BrandKit | undefined> {
    const result = await db.select().from(brandKits).where(eq(brandKits.id, id));
    return result[0];
  }

  async createBrandKit(brandKit: InsertBrandKit): Promise<BrandKit> {
    const result = await db.insert(brandKits).values(brandKit).returning();
    return result[0];
  }

  async updateBrandKit(id: string, brandKit: Partial<InsertBrandKit>): Promise<BrandKit | undefined> {
    const result = await db
      .update(brandKits)
      .set(brandKit)
      .where(eq(brandKits.id, id))
      .returning();
    return result[0];
  }

  async deleteBrandKit(id: string): Promise<boolean> {
    const result = await db.delete(brandKits).where(eq(brandKits.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DbStorage();
