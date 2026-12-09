import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-700">{siteConfig.name}</span>
          <span aria-hidden="true">·</span>
          <span>{siteConfig.tagline}</span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/#modules"
            className="transition-colors duration-150 hover:text-slate-900"
          >
            Modules
          </Link>
          <Link
            href="/#architecture"
            className="transition-colors duration-150 hover:text-slate-900"
          >
            Architecture
          </Link>
          <Link
            href="/modules/personal-workspace"
            className="transition-colors duration-150 hover:text-slate-900"
          >
            Workspace
          </Link>
        </div>
      </div>
    </footer>
  );
}
