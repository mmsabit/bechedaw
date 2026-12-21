import Image from "next/image";
import Link from "next/link";

const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Browse Listings", href: "/#featured" },
      { label: "Categories", href: "/#categories" },
      { label: "Featured Products", href: "/#featured" },
      { label: "Start Selling", href: "/#become-seller" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/#why-bechedaw" },
      { label: "Contact", href: "/#footer" },
      { label: "Terms & Conditions", href: "/#terms" },
      { label: "Privacy Policy", href: "/#privacy" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "/#help" },
      { label: "Buying Guide", href: "/#buying-guide" },
      { label: "Selling Guide", href: "/#selling-guide" },
      { label: "FAQs", href: "/#faqs" },
    ],
  },
];

const socialLinkClassName =
  "w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change";

export default function SiteFooter() {
  return (
    <footer
      id="footer"
      className="bg-light-inverse-surface text-light-inverse-on-surface pt-14 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-light-on-surface-variant/30">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Bechedaw home"
              className="inline-flex items-center bg-light-surface rounded px-3 py-1.5 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <Image
                src="/images/image_1.png"
                alt="Bechedaw.com — Community Marketplace"
                width={1536}
                height={1024}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="font-body text-body-md text-light-secondary-container">
              A trusted community marketplace for buying and selling quality
              pre-owned products across Bangladesh.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a href="#x" aria-label="Bechedaw on X" className={socialLinkClassName}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#facebook"
                aria-label="Bechedaw on Facebook"
                className={socialLinkClassName}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  public
                </span>
              </a>
              <a
                href="#instagram"
                aria-label="Bechedaw on Instagram"
                className={socialLinkClassName}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  photo_camera
                </span>
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.heading} className="flex flex-col gap-3">
              <h3 className="font-title text-label-lg text-light-inverse-on-surface">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-secondary-container">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-light-inverse-on-surface transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-label-md text-light-secondary-container">
          <p>© 2026 Bechedaw.com. All rights reserved.</p>
          <p>Built for trusted local buying &amp; selling.</p>
        </div>
      </div>
    </footer>
  );
}
