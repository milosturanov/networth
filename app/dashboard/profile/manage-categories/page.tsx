import { LoadCategories } from "@/lib/app/category";

import ManageCategoriesClient from "./manageCategoriesClient";
import { GetSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default async function ManageCategoriesServer() {
  const userId = await GetSession();

  if (!userId) {
    redirect("/login");
  }

  const Categories = await LoadCategories(userId);

  return <ManageCategoriesClient categories={Categories} userId={userId} />;
}
