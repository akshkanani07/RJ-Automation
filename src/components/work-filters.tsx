"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProjectRecord } from "@/lib/sample-projects";
import { EmptyState } from "@/components/empty-state";

export function WorkFilters({ projects }: { projects: ProjectRecord[] }) {
  const [query, setQuery] = useState("");
  const [tool, setTool] = useState<string | null>(null);
  const [industry, setIndustry] = useState<string | null>(null);
  const reducedMotion = useReducedMotion() ?? false;

  const tools = useMemo(() => [...new Set(projects.flatMap((project) => project.tools))].sort(), [projects]);
  const industries = useMemo(() => [...new Set(projects.map((project) => project.industry))].sort(), [projects]);
  const filtered = projects.filter((project) => {
    const text = `${project.title} ${project.description} ${project.industry} ${project.tools.join(" ")}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (!tool || project.tools.includes(tool)) && (!industry || project.industry === industry);
  });
  const hasFilters = Boolean(tool || industry || query);

  function clearFilters() {
    setQuery("");
    setTool(null);
    setIndustry(null);
  }

  return (
    <>
      <div className="mt-10 space-y-3 rounded-2xl border border-ink/8 bg-white p-3 shadow-sm sm:p-4">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px]">
          <label className="relative min-w-0">
            <span className="sr-only">Search case studies</span>
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or tools…" className="h-11 rounded-xl border-ink/10 bg-ivory pl-10 text-sm" />
          </label>
          <Select value={tool ?? "__all"} onValueChange={(value) => setTool(value === "__all" ? null : value)}>
            <SelectTrigger className="h-11 w-full rounded-xl border-ink/10 bg-ivory px-3 text-sm">
              <SelectValue placeholder="All tools" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all">All tools</SelectItem>
              {tools.map((value) => <SelectItem key={value} value={value}>{value}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="lg:hidden">
          <Select value={industry ?? "__all"} onValueChange={(value) => setIndustry(value === "__all" ? null : value)}>
            <SelectTrigger className="h-11 w-full rounded-xl border-ink/10 bg-ivory px-3 text-sm">
              <SelectValue placeholder="All industries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all">All industries</SelectItem>
              {industries.map((value) => <SelectItem key={value} value={value}>{value}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div role="group" aria-label="Filter by industry" className="hidden flex-wrap gap-2 lg:flex">
          <Button
            type="button"
            variant={industry === null ? "default" : "outline"}
            aria-pressed={industry === null}
            onClick={() => setIndustry(null)}
            className="min-h-11 rounded-full px-4"
          >
            All industries
          </Button>
          {industries.map((value) => (
            <Button
              key={value}
              type="button"
              variant={industry === value ? "default" : "outline"}
              aria-pressed={industry === value}
              onClick={() => setIndustry(industry === value ? null : value)}
              className="min-h-11 rounded-full px-4"
            >
              {value}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex min-h-11 items-center justify-between gap-4">
        <p className="text-sm text-slate-600" aria-live="polite" aria-atomic="true">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>
        {hasFilters && <Button type="button" variant="link" onClick={clearFilters} className="min-h-11 shrink-0 text-emerald-900">Clear filters</Button>}
      </div>
      <LazyMotion features={domAnimation}>
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length ? (
            <m.div key="project-results" layout={!reducedMotion} className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <m.div
                  key={project.id}
                  layout={!reducedMotion}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18 }}
                >
                  <ProjectCard project={project} />
                </m.div>
              ))}
            </m.div>
          ) : (
            <m.div
              key="empty-results"
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
            >
              <EmptyState
                className="mt-6"
                title={projects.length === 0 ? "There are no public case studies yet." : "No projects match those filters."}
                description={projects.length === 0
                  ? "Share the process you would like to improve and we can discuss a useful next step."
                  : "Try another search or clear the selected filters. You can also get in touch to talk through a workflow."}
              />
            </m.div>
          )}
        </AnimatePresence>
      </LazyMotion>
    </>
  );
}
