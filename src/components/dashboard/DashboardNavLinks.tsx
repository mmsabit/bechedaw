"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: ReactNode;
  exact?: boolean;
};

type DashboardNavLinksProps = {
  items: DashboardNavItem[];
  linkClassName: string;
  activeClassName: string;
  inactiveClassName: string;
};

export default function DashboardNavLinks({
  items,
  linkClassName,
  activeClassName,
  inactiveClassName,
}: DashboardNavLinksProps) {
  const pathname = usePathname();

  return (
    <>
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`${linkClassName} ${
              active ? activeClassName : inactiveClassName
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </>
  );
}
