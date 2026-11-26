"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export interface ToolItem {
  href: string;
  icon: string;
  title: string;
  desc: string;
  tag: string;
  category?: string;
  stats?: string;
}

interface CategoryHubClientProps {
  tools: ToolItem[];
  searchPlaceholder?: string;
  emptyStateText?: string;
  allLabel?: string;
  actionText?: string;
}

export function CategoryHubClient({
  tools,
  searchPlaceholder = "Search tools in this category...",
  emptyStateText = "No tools match your search criteria.",
  allLabel = "All Tools",
  actionText = "Open Tool",
}: CategoryHubClientProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // Extract unique tags for quick filter chips
  const tags = useMemo(() => {
    const set = new Set<string>();
    tools.forEach((t) => {
      if (t.tag) set.add(t.tag);
    });
    return Array.from(set);
  }, [tools]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesQuery =
        !query.trim() ||
        tool.title.toLowerCase().includes(query.toLowerCase()) ||
        tool.desc.toLowerCase().includes(query.toLowerCase()) ||
        tool.tag.toLowerCase().includes(query.toLowerCase());

      const matchesTag = activeFilter === "all" || tool.tag === activeFilter;

      return matchesQuery && matchesTag;
    });
  }, [tools, query, activeFilter]);

  return (
    <div>
      {/* Search and Quick Filters */}
      <div className="mb-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 select-none">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 p-1"
            >
              ✕
            </button>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                activeFilter === "all"
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {allLabel} ({tools.length})
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                  activeFilter === tag
                    ? "bg-blue-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid of Tools */}
      {filteredTools.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 group-hover:scale-105 transition-all">
                    {tool.icon}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-2xs font-bold text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                    {tool.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  {tool.desc}
                </p>
              </div>

              {tool.stats && (
                <div className="mt-4 pt-3 border-t border-slate-100 text-2xs font-mono text-slate-400">
                  {tool.stats}
                </div>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>{actionText}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center bg-slate-50">
          <p className="text-sm text-slate-500">{emptyStateText}</p>
          <button
            onClick={() => {
              setQuery("");
              setActiveFilter("all");
            }}
            className="mt-3 text-xs font-bold text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
