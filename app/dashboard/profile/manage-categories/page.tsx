import { LoadCategories } from "@/lib/app/category";

import ManageCategoriesClient from "./manageCategoriesClient";

export default async function ManageCategoriesServer() {
  const Categories = await LoadCategories();

  return <ManageCategoriesClient categories={Categories} />;
}
