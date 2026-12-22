import type { Metadata } from "next";
import {
  MdCategory,
  MdCheckCircle,
  MdListAlt,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Category",
};

const categories = [
  { name: "Electronics", listings: 842, sellers: 126, status: "Active" },
  { name: "Furniture", listings: 468, sellers: 84, status: "Active" },
  { name: "Fashion", listings: 731, sellers: 102, status: "Active" },
  { name: "Vehicles", listings: 216, sellers: 41, status: "Active" },
  { name: "Home & Garden", listings: 389, sellers: 67, status: "Active" },
  { name: "Books & Hobbies", listings: 274, sellers: 53, status: "Active" },
  { name: "Sports & Outdoors", listings: 168, sellers: 32, status: "Active" },
  { name: "Others", listings: 126, sellers: 18, status: "Review" },
];

export default async function AdminCategoryPage() {
  await requireDashboardRole("admin");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Category"
        description="Manage the marketplace categories used by buyers and sellers."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
            <MdCategory className="text-[18px]" aria-hidden="true" />
            <span>8 categories</span>
          </span>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Total categories
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            8
          </p>
          <p className="mt-3 font-body text-label-md text-light-outline">
            7 active · 1 under review
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Categorized listings
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            3,214
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdListAlt className="text-[16px]" aria-hidden="true" />
            <span>Across all categories</span>
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Active sellers
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            486
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdCheckCircle className="text-[16px]" aria-hidden="true" />
            <span>Verified storefronts</span>
          </p>
        </article>
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="border-b border-light-outline-variant px-5 py-4">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Marketplace categories
          </h2>
          <p className="font-body text-label-md text-light-on-surface-variant">
            Listings and seller counts by category.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">Category</th>
                <th scope="col" className="px-5 py-3 text-right font-label">Listings</th>
                <th scope="col" className="px-5 py-3 text-right font-label">Sellers</th>
                <th scope="col" className="px-5 py-3 font-label">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {categories.map((category) => (
                <tr key={category.name}>
                  <td className="px-5 py-3.5 font-title text-label-lg text-light-on-surface">
                    {category.name}
                  </td>
                  <td className="px-5 py-3.5 text-right text-light-on-surface tabular-nums">
                    {category.listings.toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 text-right text-light-on-surface-variant tabular-nums">
                    {category.sellers}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 font-label text-label-sm ${
                        category.status === "Active"
                          ? "bg-light-primary-container text-light-on-primary-container"
                          : "bg-accent-container text-on-accent-container"
                      }`}
                    >
                      {category.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
