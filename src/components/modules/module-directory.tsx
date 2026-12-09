"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MATH_MODULES, MODULE_CATEGORIES } from "@/config/modules";
import { cn } from "@/lib/utils";
import type { ModuleCategory, ModuleEngine } from "@/types/module";

const ENGINE_LABELS: Record<ModuleEngine, string> = {
  mathjs: "Math.js",
  nerdamer: "Nerdamer",
  plotly: "Plotly.js",
  katex: "KaTeX",
  three: "Three.js",
  supabase: "Supabase",
  "web-audio": "Web Audio API",
  "web-speech": "Web Speech API",
};

type CategoryFilter = "all" | ModuleCategory;

export function ModuleDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");

  const visibleModules =
    selectedCategory === "all"
      ? MATH_MODULES
      : MATH_MODULES.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter modules by category"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150",
            selectedCategory === "all"
              ? "bg-blue-900 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
          )}
        >
          All Modules ({MATH_MODULES.length})
        </button>

        {MODULE_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150",
              selectedCategory === category.id
                ? "bg-blue-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {visibleModules.map((moduleItem) => {
          const orderLabel = String(moduleItem.order).padStart(2, "0");

          return (
            <Link
              key={moduleItem.id}
              href={`/modules/${moduleItem.slug}`}
              className="group flex flex-col justify-between gap-4 px-5 py-5 transition-colors duration-150 hover:bg-slate-50/90 sm:flex-row sm:items-center sm:px-6"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 font-mono text-xs font-medium text-slate-400">
                  {orderLabel}
                </span>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-semibold text-slate-900 transition-colors duration-150 group-hover:text-blue-900">
                      {moduleItem.title}
                    </h3>
                    <Badge
                      variant={
                        moduleItem.status === "scaffolded"
                          ? "secondary"
                          : "outline"
                      }
                      className={cn(
                        "rounded px-2 py-0 text-[11px] font-medium",
                        moduleItem.status === "scaffolded"
                          ? "bg-blue-50 text-blue-900"
                          : "border-slate-200 text-slate-500"
                      )}
                    >
                      {moduleItem.status === "scaffolded"
                        ? "Architecture Ready"
                        : "Planned"}
                    </Badge>
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                    {moduleItem.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                <div className="flex flex-wrap gap-1.5">
                  {moduleItem.engines.map((engine) => (
                    <span
                      key={engine}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600"
                    >
                      {ENGINE_LABELS[engine]}
                    </span>
                  ))}
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-900" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
