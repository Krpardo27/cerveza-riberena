import { prisma } from "@/src/lib/prisma";
import BeersSection from "./BeerSection";

async function getCategories() {
  return prisma.category.findMany({
    include: {
      products: true,
    },
  });
}

export default async function Beers() {
  const categories = await getCategories();

  return <BeersSection categories={categories} />;
}