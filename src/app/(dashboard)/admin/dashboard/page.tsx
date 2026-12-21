import type { Metadata } from "next";
import {
  MdAdminPanelSettings,
  MdCheckCircle,
  MdFlag,
  MdListAlt,
  MdPeopleOutline,
  MdPendingActions,
  MdStoreMallDirectory,
  MdTrendingUp,
  MdVerified,
  MdWarningAmber,
} from "react-icons/md";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

const stats = [
  {
    label: "Total users",
    value: "12,840",
    detail: "+18.2% this month",
    icon: MdPeopleOutline,
    trendClass: "text-light-primary",
    iconClass: "bg-light-secondary text-light-secondary-container",
  },
  {
    label: "Active listings",
    value: "3,214",
    detail: "+124 this week",
    icon: MdListAlt,
    trendClass: "text-light-primary",
    iconClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    label: "Seller approvals",
    value: "18",
    detail: "6 waiting over 24h",
    icon: MdStoreMallDirectory,
    trendClass: "text-amber-600",
    iconClass: "bg-accent-container text-on-accent-container",
  },
  {
    label: "Open reports",
    value: "7",
    detail: "2 high priority",
    icon: MdFlag,
    trendClass: "text-error",
    iconClass: "bg-error/10 text-error",
  },
];

const sellerQueue = [
  {
    name: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    store: "Ayesha Fashion Finds",
    category: "Fashion",
    submitted: "2 hours ago",
    initials: "AR",
  },
  {
    name: "Rakib Hasan",
    email: "rakib.hasan@example.com",
    store: "Dhaka Gadget Hub",
    category: "Electronics",
    submitted: "5 hours ago",
    initials: "RH",
  },
  {
    name: "Nusrat Jahan",
    email: "nusrat.j@example.com",
    store: "Nusrat Camera Corner",
    category: "Electronics",
    submitted: "1 day ago",
    initials: "NJ",
  },
];

const recentUsers = [
  {
    name: "Farhana Yasmin",
    email: "farhana@example.com",
    role: "Buyer",
    roleClass: "bg-light-secondary-container text-light-on-secondary-container",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    name: "Tariqul Islam",
    email: "tariqul@example.com",
    role: "Seller",
    roleClass: "bg-accent-container text-on-accent-container",
    status: "Verified",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
  {
    name: "Samira Chowdhury",
    email: "samira@example.com",
    role: "Seller",
    roleClass: "bg-accent-container text-on-accent-container",
    status: "Pending",
    statusClass: "bg-light-surface-container-low text-light-on-surface-variant",
  },
  {
    name: "Mahmudul Hasan",
    email: "mahmudul@example.com",
    role: "Buyer",
    roleClass: "bg-light-secondary-container text-light-on-secondary-container",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
  },
];

const reports = [
  {
    listing: "Vintage Camera Lens",
    reason: "Item not as described",
    reporter: "Farhana Y.",
    priority: "High",
    priorityClass: "border-error/20 bg-error/10 text-error",
  },
  {
    listing: "iPhone 13 (128GB)",
    reason: "Possible duplicate listing",
    reporter: "Tariqul I.",
    priority: "Medium",
    priorityClass: "border-accent/30 bg-accent-container text-on-accent-container",
  },
  {
    listing: "Leather Tote Bag",
    reason: "Unresponsive seller",
    reporter: "Nusrat J.",
    priority: "Low",
    priorityClass: "border-light-outline-variant bg-light-background text-light-on-surface-variant",
  },
];

const weeklyActivity = [
  { day: "Mon", value: 48 },
  { day: "Tue", value: 62 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 76 },
  { day: "Fri", value: 68 },
  { day: "Sat", value: 92 },
  { day: "Sun", value: 74 },
];

export default async function AdminDashboardPage() {
  const user = await requireDashboardRole("admin");
  const firstName = user.name?.trim().split(/\s+/)[0] || "Admin";

  return (
    <div className="flex flex-col gap-7">
      <section
        id="overview"
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="flex items-center gap-1.5 font-label text-label-md uppercase tracking-wider text-light-on-surface-variant">
            <MdAdminPanelSettings
              className="text-[18px] text-light-primary"
              aria-hidden="true"
            />
            <span>Admin Console</span>
          </p>
          <h1 className="mt-1 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
            Welcome back, {firstName}.
          </h1>
          <p className="mt-1.5 max-w-2xl font-body text-body-lg text-light-on-surface-variant text-pretty">
            Monitor users, moderate listings, and review seller applications
            across the Bechedaw marketplace.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
          <span
            className="h-2 w-2 rounded-full bg-light-primary"
            aria-hidden="true"
          />
          <span>All systems operational</span>
        </div>
      </section>

      <section
        aria-label="Platform summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${stat.iconClass}`}
                  aria-hidden="true"
                >
                  <Icon className="text-[22px]" />
                </span>
              </div>
              <p
                className={`mt-3 flex items-center gap-1 font-label text-label-md ${stat.trendClass}`}
              >
                <MdTrendingUp className="text-[16px]" aria-hidden="true" />
                <span>{stat.detail}</span>
              </p>
            </article>
          );
        })}
      </section>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <section
          id="seller-queue"
          className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)] xl:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Seller approval queue
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Applications waiting for manual verification.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-container px-2.5 py-1 font-label text-label-sm text-on-accent-container">
              <MdPendingActions className="text-[15px]" aria-hidden="true" />
              <span>18 pending</span>
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
                <tr>
                  <th scope="col" className="px-5 py-3 font-label">
                    Applicant
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Store
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Category
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Submitted
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {sellerQueue.map((applicant) => (
                  <tr key={applicant.email}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-secondary font-label text-label-md text-light-secondary-container"
                          aria-hidden="true"
                        >
                          {applicant.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-title text-label-lg text-light-on-surface">
                            {applicant.name}
                          </p>
                          <p className="truncate text-label-sm text-light-on-surface-variant">
                            {applicant.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface">
                      {applicant.store}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                      {applicant.category}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                      {applicant.submitted}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-container px-2.5 py-1 font-label text-label-sm text-on-accent-container">
                        <MdWarningAmber
                          className="text-[14px]"
                          aria-hidden="true"
                        />
                        <span>Review</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="listings"
          className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)] xl:col-span-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Listing activity
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                New listings this week
              </p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded bg-light-secondary text-light-secondary-container" aria-hidden="true">
              <MdListAlt className="text-[20px]" />
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              475
            </span>
            <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary">
              <MdTrendingUp className="text-[15px]" aria-hidden="true" />
              <span>+8.6%</span>
            </span>
          </div>

          <div
            className="mt-5 flex h-36 items-end gap-2"
            role="img"
            aria-label="Weekly new listing activity: Monday 48, Tuesday 62, Wednesday 55, Thursday 76, Friday 68, Saturday 92, Sunday 74."
          >
            {weeklyActivity.map((entry) => (
              <div
                key={entry.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div
                  className="w-full rounded-t bg-linear-to-t from-light-secondary to-light-primary transition-all"
                  style={{ height: `${entry.value}%` }}
                />
                <span className="font-body text-[11px] text-light-on-surface-variant">
                  {entry.day}
                </span>
              </div>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-light-outline-variant pt-4">
            <div>
              <dt className="font-body text-label-sm text-light-on-surface-variant">
                Approved today
              </dt>
              <dd className="mt-0.5 flex items-center gap-1.5 font-title text-title-md text-light-on-surface">
                <MdCheckCircle
                  className="text-[17px] text-light-primary"
                  aria-hidden="true"
                />
                <span>132</span>
              </dd>
            </div>
            <div>
              <dt className="font-body text-label-sm text-light-on-surface-variant">
                Flagged listings
              </dt>
              <dd className="mt-0.5 flex items-center gap-1.5 font-title text-title-md text-light-on-surface">
                <MdFlag
                  className="text-[17px] text-error"
                  aria-hidden="true"
                />
                <span>7</span>
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <section
          id="users"
          className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)] xl:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Newest users
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Recently registered buyers and sellers.
              </p>
            </div>
            <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
              4 this week
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
                <tr>
                  <th scope="col" className="px-5 py-3 font-label">
                    User
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Role
                  </th>
                  <th scope="col" className="px-5 py-3 font-label">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {recentUsers.map((account) => (
                  <tr key={account.email}>
                    <td className="px-5 py-3.5">
                      <p className="font-title text-label-lg text-light-on-surface">
                        {account.name}
                      </p>
                      <p className="text-label-sm text-light-on-surface-variant">
                        {account.email}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 font-label text-label-sm ${account.roleClass}`}
                      >
                        {account.role}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-label text-label-sm ${account.statusClass}`}
                      >
                        {account.status === "Verified" ? (
                          <MdVerified
                            className="text-[14px]"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{account.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="reports"
          className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)] xl:col-span-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Open reports
              </h2>
              <p className="font-body text-label-md text-light-on-surface-variant">
                Listings and conversations flagged by the community.
              </p>
            </div>
            <span className="rounded-full bg-error/10 px-2.5 py-1 font-label text-label-sm text-error">
              7 open
            </span>
          </div>

          <ul className="divide-y divide-light-outline-variant">
            {reports.map((report) => (
              <li key={report.listing} className="px-5 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-title text-label-lg text-light-on-surface">
                      {report.listing}
                    </p>
                    <p className="mt-0.5 font-body text-body-md text-light-on-surface-variant">
                      {report.reason}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 font-label text-label-sm ${report.priorityClass}`}
                  >
                    {report.priority}
                  </span>
                </div>
                <p className="mt-2 font-body text-label-md text-light-on-surface-variant">
                  Reported by {report.reporter}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
