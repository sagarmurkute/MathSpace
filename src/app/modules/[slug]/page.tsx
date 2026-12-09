import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  MATH_MODULES,
  MODULE_CATEGORIES,
  getModuleBySlug,
} from "@/config/modules";

export function generateStaticParams() {
  return MATH_MODULES.map((moduleItem) => ({
    slug: moduleItem.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/modules/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const moduleItem = getModuleBySlug(slug);

  if (!moduleItem) {
    return {
      title: "Module Not Found",
    };
  }

  return {
    title: moduleItem.title,
    description: moduleItem.summary,
  };
}

export default async function ModuleDetailPage({
  params,
}: PageProps<"/modules/[slug]">) {
  const { slug } = await params;
  const moduleItem = getModuleBySlug(slug);

  if (!moduleItem) {
    notFound();
  }

  const category = MODULE_CATEGORIES.find(
    (entry) => entry.id === moduleItem.category
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/#modules"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-blue-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all modules
      </Link>

      <div className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-semibold text-slate-400">
            MODULE {String(moduleItem.order).padStart(2, "0")}
          </span>
          <Badge variant="outline" className="border-slate-200 text-slate-600">
            {category?.label ?? moduleItem.category}
          </Badge>
          <Badge
            variant={moduleItem.status === "scaffolded" ? "secondary" : "outline"}
            className={
              moduleItem.status === "scaffolded"
                ? "bg-blue-50 text-blue-900"
                : "border-slate-200 text-slate-500"
            }
          >
            {moduleItem.status === "scaffolded"
              ? "Architecture Ready"
              : "Planned"}
          </Badge>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {moduleItem.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {moduleItem.summary}
        </p>
      </div>

      <Separator className="my-10" />

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase">
            Planned Capabilities
          </h2>
          <ul className="space-y-3">
            {moduleItem.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-900" />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 rounded-lg border border-slate-200 bg-slate-50/60 p-5">
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Feature Directory
            </h2>
            <p className="mt-1.5 font-mono text-sm text-slate-900">
              {moduleItem.featureDir}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Assigned Engines
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {moduleItem.engines.map((engine) => (
                <span
                  key={engine}
                  className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {engine}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-500">
            This module is registered in the MathSpace architecture and ready for
            focused feature implementation without altering core platform layout
            or math utilities.
          </p>
        </div>
      </div>

      {moduleItem.subtools && moduleItem.subtools.length > 0 ? (
        <div className="mt-12 space-y-5">
          <Separator />
          <div className="space-y-1 pt-2">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase">
              Independent Tools
            </h2>
            <p className="text-sm text-slate-600">
              Modular subtools designed with isolated logic and browser-native
              capabilities.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {moduleItem.subtools.map((subtool) => (
              <div
                key={subtool.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-slate-900">
                      {subtool.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {subtool.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {subtool.capabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-900" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  <p className="font-mono text-xs text-slate-500">
                    {subtool.featureDir}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {subtool.engines.map((engine) => (
                      <span
                        key={engine}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {engine}
                      </span>
                    ))}
                  </div>
                  {subtool.integratesWith && subtool.integratesWith.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-500">
                      <span>Integrates with:</span>
                      {subtool.integratesWith.map((targetSlug) => {
                        const target = getModuleBySlug(targetSlug);
                        if (!target) return null;
                        return (
                          <Link
                            key={targetSlug}
                            href={`/modules/${target.slug}`}
                            className="font-medium text-blue-900 hover:underline"
                          >
                            {target.title}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
