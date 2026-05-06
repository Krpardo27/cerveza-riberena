import { prisma } from "@/src/lib/prisma";
import BeersSection, { type CategoryWithProducts } from "./BeerSection";

async function getCategories() {
  return prisma.category.findMany({
    include: {
      products: {
        select: {
          id: true,
          name: true,
          description: true,
          image: true,
          basePrice: true,
        },
      },
    },
  });
}

export default async function Beers() {
  const categoriesDb = await getCategories();

  const categories: CategoryWithProducts[] = categoriesDb.map((category) => ({
    id: category.id,
    slug: category.slug,
    name: category.name,
    image: category.image,
    products: category.products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description ?? "",
      image: product.image,
      basePrice: product.basePrice,
    })),
  }));

  return <BeersSection categories={categories} />;
}