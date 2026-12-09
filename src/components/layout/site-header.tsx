import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity duration-150 hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-blue-900/15 bg-blue-950 text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 18h16" />
              <path d="M6 20V4" />
              <path d="M6 16c3-7 6-9 12-9" />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-7"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#modules"
            className="hidden rounded-md bg-blue-900 px-3.5 py-1.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 sm:inline-flex"
          >
            Explore
          </Link>
        </nav>
      </div>
    </header>
  );
}
