"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#featured", label: "Browse Listings" },
  { href: "/#categories", label: "Categories" },
  { href: "/#why-bechedaw", label: "About Us" },
  { href: "/#footer", label: "Contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant transition-shadow duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 lg:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <Image
              src="/images/image_1.png"
              alt="Bechedaw.com — Community Marketplace"
              width={1536}
              height={1024}
              className="h-11 lg:h-12 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-6 shrink-0"
          >
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label text-label-lg whitespace-nowrap ${
                  index === 0 && isHome
                    ? "text-light-primary"
                    : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <form
            id="nav-search-form"
            action="/#featured"
            className="hidden md:flex items-center flex-1 max-w-md bg-light-background border border-light-outline-variant rounded p-1 focus-within:border-light-primary focus-within:bg-light-surface transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-light-outline text-[20px] pl-2.5 pr-1.5 shrink-0"
              aria-hidden="true"
            >
              search
            </span>
            <label htmlFor="nav-search-input" className="sr-only">
              What are you looking for?
            </label>
            <input
              id="nav-search-input"
              type="search"
              placeholder="What are you looking for?"
              className="w-full bg-transparent border-0 py-1.5 px-1 text-body-md text-light-on-surface placeholder:text-light-outline focus:ring-0"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors duration-state-change shrink-0"
            >
              <span>Search</span>
            </button>
          </form>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
            >
              <span>Login</span>
            </Link>
            <Link
              href="/signup"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change whitespace-nowrap"
            >
              <span>Register</span>
            </Link>
            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
            >
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="xl:hidden border-t border-light-outline-variant py-4 flex flex-col gap-4"
        >
          <form
            action="/#featured"
            className="md:hidden flex items-center bg-light-background border border-light-outline-variant rounded p-1"
          >
            <span
              className="material-symbols-outlined text-light-outline text-[20px] pl-2 pr-1.5"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              placeholder="What are you looking for?"
              aria-label="What are you looking for?"
              className="w-full bg-transparent border-0 py-1.5 px-1 text-body-md text-light-on-surface placeholder:text-light-outline focus:ring-0"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md"
            >
              Search
            </button>
          </form>
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2 rounded font-label text-label-lg ${
                  index === 0 && isHome
                    ? "bg-light-primary-container text-light-on-primary-container"
                    : "text-light-on-surface-variant hover:bg-light-surface-container-low"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="sm:hidden grid grid-cols-2 gap-2.5 pt-2 border-t border-light-outline-variant">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg"
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
