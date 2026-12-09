import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnginePreview } from "@/components/math/engine-preview";
import { ModuleDirectory } from "@/components/modules/module-directory";
import { Separator } from "@/components/ui/separator";
import { MATH_MODULES } from "@/config/modules";
import { siteConfig } from "@/config/site";

const ARCHITECTURE_LAYERS = [
  {
    path: "src/app",
    role: "Next.js App Router pages, layouts, and server-first routes",
  },
  {
    path: "src/features",
    role: "Isolated domain logic and state models for all product modules",
  },
  {
    path: "src/lib/math",
    role: "Deterministic computation via Math.js, Nerdamer, and KaTeX",
  },
  {
    path: "src/lib/supabase",
    role: "PostgreSQL, Auth, and SSR cookie session management",
  },
  {
    path: "src/components",
    role: "Modular UI primitives (shadcn/ui) and shared layout components",
  },
  {
    path: "src/config & src/types",
    role: "Centralized module registry, strict TypeScript models, and env guards",
  },
] as const;

export default function HomePage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-blue-900 uppercase">
              Interactive Mathematics Platform
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12]">
              Mathematics made clear through visual rigor.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteConfig.description} Built for learners from secondary school
              to university engineering.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="#modules"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-blue-900 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800"
              >
                Explore {MATH_MODULES.length} modules
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#architecture"
                className="inline-flex h-10 items-center rounded-md border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-950"
              >
                Review architecture
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EnginePreview />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.philosophy.map((principle) => (
              <div key={principle.title} className="space-y-2">
                <div className="h-0.5 w-8 bg-blue-900" />
                <h2 className="text-sm font-semibold text-slate-900">
                  {principle.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="modules"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-widest text-blue-900 uppercase">
              Platform Scope
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Product Modules
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Modular laboratories, audio/voice interfaces, and learning workflows
            architected for incremental, verified delivery.
          </p>
        </div>

        <ModuleDirectory />
      </section>

      <Separator className="mx-auto max-w-6xl" />

      <section
        id="architecture"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="text-xs font-semibold tracking-widest text-blue-900 uppercase">
              Foundation
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Clean architectural separation
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Mathematical computation, symbolic algebra, persistence, and
              presentation layers are decoupled so each module stays testable
              and server-first by default.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {ARCHITECTURE_LAYERS.map((layer) => (
              <div
                key={layer.path}
                className="rounded-lg border border-slate-200 bg-slate-50/50 p-4"
              >
                <p className="font-mono text-xs font-semibold text-blue-900">
                  {layer.path}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {layer.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
