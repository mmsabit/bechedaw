import type { Metadata } from "next";
import {
  MdCheckCircle,
  MdFlag,
  MdListAlt,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Listing Moderation",
};

const flaggedListings = [
  {
    title: "Vintage Camera Lens",
    seller: "Nusrat Camera Corner",
    reason: "Item not as described",
    reporter: "Farhana Y.",
    priority: "High",
    priorityClass: "border-error/20 bg-error/10 text-error",
  },
  {
    title: "iPhone 13 (128GB)",
    seller: "Dhaka Gadget Hub",
    reason: "Possible duplicate listing",
    reporter: "Tariqul I.",
    priority: "Medium",
    priorityClass: "border-accent/30 bg-accent-container text-on-accent-container",
  },
  {
    title: "Leather Tote Bag",
    seller: "Ayesha Fashion Finds",
    reason: "Unresponsive seller",
    reporter: "Nusrat J.",
    priority: "Low",
    priorityClass:
      "border-light-outline-variant bg-light-background text-light-on-surface-variant",
  },
];

export default async function AdminListingModerationPage() {
  await requireDashboardRole("admin");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Listing moderation"
        description="Review reported listings and keep marketplace content accurate and trustworthy."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-error/10 px-3.5 py-1.5 font-label text-label-lg text-error">
            <MdFlag className="text-[18px]" aria-hidden="true" />
            <span>7 open reports</span>
          </span>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Active listings
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            3,214
          </p>
          <p className="mt-3 font-body text-label-md text-light-outline">
            +124 this week
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Approved today
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            132
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdCheckCircle className="text-[16px]" aria-hidden="true" />
            <span>Within review target</span>
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Flagged listings
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            7
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-error">
            <MdFlag className="text-[16px]" aria-hidden="true" />
            <span>2 high priority</span>
          </p>
        </article>
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Reported listings
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Listings and conversations flagged by the community.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
            <MdListAlt className="text-[15px]" aria-hidden="true" />
            <span>Needs review</span>
          </span>
        </div>

        <ul className="divide-y divide-light-outline-variant">
          {flaggedListings.map((report) => (
            <li key={report.title} className="px-5 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-title text-label-lg text-light-on-surface">
                    {report.title}
                  </p>
                  <p className="mt-0.5 font-body text-body-md text-light-on-surface-variant">
                    {report.reason} · {report.seller}
                  </p>
                  <p className="mt-2 font-body text-label-md text-light-on-surface-variant">
                    Reported by {report.reporter}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 font-label text-label-sm ${report.priorityClass}`}
                >
                  {report.priority}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
