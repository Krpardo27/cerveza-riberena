import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

import { categories } from "./data/categories";
import { products } from "./data/products";

type SeedProduct = {
  name: string;
  slug: string;
  image: string;
  description: string;
  price: number;
  category: string;
  stock?: number;

  beer?: {
    style: string;
    abv: number;
    ibu: number;
    color: string;
  };

  format?: string;
  volume?: number;
  isBundle?: boolean;
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding...");

  const createdCategories = await Promise.all(
    categories.map((cat) =>
      prisma.category.upsert({
        where: { slug: cat.slug },
        update: {},
        create: {
          name: cat.name,
          slug: cat.slug,
          image: cat.image,
        },
      })
    )
  );

  const categoryMap: Record<string, string> = Object.fromEntries(
    createdCategories.map((c) => [c.slug, c.id])
  );

  console.log("✅ Categories seeded");

  for (const product of products as SeedProduct[]) {
    const categoryId = categoryMap[product.category];

    if (!categoryId) {
      throw new Error(`❌ Category not found: ${product.category}`);
    }

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,

        image: product.image,

        basePrice: product.price,
        stock: product.stock ?? 10, 

        categoryId,
      },
    });
  }

  console.log("✅ Products seeded");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });