import type { Metadata } from "next";
import CategoryManager from "@/components/dashboard/CategoryManager";
import { requireDashboardRole } from "@/lib/dashboard-auth";
import type { CategoryRecord } from "@/lib/category";
import { getServerUri } from "@/lib/seller";
import { serverApiFetch } from "@/lib/token";

export const metadata: Metadata = {
  title: "Category",
};

async function getCategories(): Promise<CategoryRecord[]> {
  const response = await serverApiFetch(`${getServerUri()}/category`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to load categories (${response.status}).`);
  }

  const data = (await response.json()) as unknown;

  if (!Array.isArray(data)) {
    throw new Error("Unexpected category response from server.");
  }

  return data as CategoryRecord[];
}

export default async function AdminCategoryPage() {
  await requireDashboardRole("admin");

  let categories: CategoryRecord[] = [];
  let loadError: string | null = null;

  try {
    categories = await getCategories();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Unable to load categories. Please try again.";
  }

  if (loadError) {
    return (
      <div className="flex flex-col gap-7">
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-error/20 bg-error/10 p-5 text-error"
        >
          <h1 className="font-headline text-title-lg">
            Unable to load categories
          </h1>
          <p className="font-body text-body-md">{loadError}</p>
        </div>
      </div>
    );
  }

  return <CategoryManager initialCategories={categories} />;
}
