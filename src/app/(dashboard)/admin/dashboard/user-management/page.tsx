import type { Metadata } from "next";
import {
  MdAdminPanelSettings,
  MdPeopleOutline,
  MdPersonAddAlt,
  MdVerified,
} from "react-icons/md";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export const metadata: Metadata = {
  title: "User Management",
};

const stats = [
  {
    label: "Total users",
    value: "12,840",
    detail: "+18.2% this month",
    icon: MdPeopleOutline,
    iconClass: "bg-light-secondary text-light-secondary-container",
  },
  {
    label: "New this week",
    value: "312",
    detail: "Buyers and sellers combined",
    icon: MdPersonAddAlt,
    iconClass: "bg-light-primary-container text-light-primary",
  },
  {
    label: "Verified sellers",
    value: "486",
    detail: "Approved storefronts",
    icon: MdVerified,
    iconClass: "bg-accent-container text-on-accent-container",
  },
];

const users = [
  {
    name: "Farhana Yasmin",
    email: "farhana@example.com",
    role: "Buyer",
    roleClass: "bg-light-secondary-container text-light-on-secondary-container",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    joined: "21 Dec 2026",
  },
  {
    name: "Tariqul Islam",
    email: "tariqul@example.com",
    role: "Seller",
    roleClass: "bg-accent-container text-on-accent-container",
    status: "Verified",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    joined: "19 Dec 2026",
  },
  {
    name: "Samira Chowdhury",
    email: "samira@example.com",
    role: "Seller",
    roleClass: "bg-accent-container text-on-accent-container",
    status: "Pending",
    statusClass: "bg-light-surface-container-low text-light-on-surface-variant",
    joined: "18 Dec 2026",
  },
  {
    name: "Mahmudul Hasan",
    email: "mahmudul@example.com",
    role: "Buyer",
    roleClass: "bg-light-secondary-container text-light-on-secondary-container",
    status: "Active",
    statusClass: "bg-light-primary-container text-light-on-primary-container",
    joined: "17 Dec 2026",
  },
];

export default async function AdminUserManagementPage() {
  await requireDashboardRole("admin");

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="User management"
        description="Review registered buyers and sellers, account roles, and verification status."
        action={
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
            <MdAdminPanelSettings className="text-[18px]" aria-hidden="true" />
            <span>Role-restricted access</span>
          </span>
        }
      />

      <section
        aria-label="User summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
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
              <p className="mt-3 font-body text-label-md text-light-outline">
                {stat.detail}
              </p>
            </article>
          );
        })}
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Recent users
            </h2>
            <p className="font-body text-label-md text-light-on-surface-variant">
              Recently registered accounts.
            </p>
          </div>
          <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant">
            4 this week
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">User</th>
                <th scope="col" className="px-5 py-3 font-label">Role</th>
                <th scope="col" className="px-5 py-3 font-label">Status</th>
                <th scope="col" className="px-5 py-3 font-label">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {users.map((account) => (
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
                      className={`inline-block rounded-full px-2.5 py-1 font-label text-label-sm ${account.statusClass}`}
                    >
                      {account.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-light-on-surface-variant">
                    {account.joined}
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
