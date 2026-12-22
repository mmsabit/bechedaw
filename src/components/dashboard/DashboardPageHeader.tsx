import type { ReactNode } from "react";

type DashboardPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export default function DashboardPageHeader({
  eyebrow,
  title,
  description,
  action,
}: DashboardPageHeaderProps) {
  return (
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="font-label text-label-md uppercase tracking-wider text-light-primary">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-headline text-headline-lg-mobile text-light-on-surface text-balance lg:text-headline-lg">
          {title}
        </h1>
        <p className="mt-1.5 max-w-2xl font-body text-body-lg text-light-on-surface-variant text-pretty">
          {description}
        </p>
      </div>
      {action ? <div>{action}</div> : null}
    </section>
  );
}
