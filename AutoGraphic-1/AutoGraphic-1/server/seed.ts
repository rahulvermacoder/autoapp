import { db } from "@db";
import { templates } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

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
          {
            type: "image",
            src: "/generated_images/Coffee_shop_Instagram_template_eeaa828d.png",
            width: 1080,
            height: 1080,
            left: 0,
            top: 0,
          },
          {
            type: "text",
            text: "Fresh Brew Daily",
            fontSize: 64,
            fontFamily: "Plus Jakarta Sans",
            fill: "#3b2414",
            left: 100,
            top: 450,
            fontWeight: "bold",
          },
        ],
      },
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
          {
            type: "image",
            src: "/generated_images/Fitness_gym_Instagram_template_7bb4d78e.png",
            width: 1080,
            height: 1080,
            left: 0,
            top: 0,
          },
          {
            type: "text",
            text: "Transform Your Body",
            fontSize: 60,
            fontFamily: "Plus Jakarta Sans",
            fill: "#ff6b35",
            left: 100,
            top: 500,
            fontWeight: "bold",
          },
        ],
      },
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
          {
            type: "image",
            src: "/generated_images/Real_estate_Instagram_template_e9d802ea.png",
            width: 1080,
            height: 1080,
            left: 0,
            top: 0,
          },
          {
            type: "text",
            text: "Dream Home Awaits",
            fontSize: 56,
            fontFamily: "Plus Jakarta Sans",
            fill: "#1e3a8a",
            left: 100,
            top: 480,
            fontWeight: "bold",
          },
        ],
      },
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
          {
            type: "image",
            src: "/generated_images/Retail_sale_Instagram_template_148be7d7.png",
            width: 1080,
            height: 1080,
            left: 0,
            top: 0,
          },
          {
            type: "text",
            text: "Big Sale 50% Off",
            fontSize: 68,
            fontFamily: "Plus Jakarta Sans",
            fill: "#ec4899",
            left: 100,
            top: 450,
            fontWeight: "bold",
          },
        ],
      },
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
          {
            type: "image",
            src: "/generated_images/LinkedIn_business_template_a1d5a2e0.png",
            width: 1080,
            height: 1080,
            left: 0,
            top: 0,
          },
          {
            type: "text",
            text: "Unlock Your Potential",
            fontSize: 54,
            fontFamily: "Plus Jakarta Sans",
            fill: "#1e40af",
            left: 100,
            top: 500,
            fontWeight: "bold",
          },
        ],
      },
    },
    {
      name: "Coffee Shop Facebook",
      category: "Food & Beverage",
      platform: "facebook",
      thumbnailUrl: "/generated_images/Coffee_shop_Instagram_template_eeaa828d.png",
      width: 1200,
      height: 630,
      canvasData: {
        objects: [
          {
            type: "image",
            src: "/generated_images/Coffee_shop_Instagram_template_eeaa828d.png",
            width: 1200,
            height: 630,
            left: 0,
            top: 0,
          },
          {
            type: "text",
            text: "Your Daily Coffee Fix",
            fontSize: 52,
            fontFamily: "Plus Jakarta Sans",
            fill: "#3b2414",
            left: 80,
            top: 280,
            fontWeight: "bold",
          },
        ],
      },
    },
  ];

  console.log(`Inserting ${sampleTemplates.length} templates...`);
  
  for (const template of sampleTemplates) {
    await db.insert(templates).values(template);
  }

  console.log("Database seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
