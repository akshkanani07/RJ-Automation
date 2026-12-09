"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/project-card";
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

  const tools = useMemo(() => [...new Set(projects.flatMap((project) => project.tools))].sort(), [projects]);
  const industries = useMemo(() => [...new Set(projects.map((project) => project.industry))].sort(), [projects]);
  const filtered = projects.filter((project) => {
    const text = `${project.title} ${project.description} ${project.industry} ${project.tools.join(" ")}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (!tool || project.tools.includes(tool)) && (!industry || project.industry === industry);
  });

  return (
    <>
      <div className="mt-10 grid gap-3 rounded-2xl border border-ink/8 bg-white p-3 shadow-sm sm:grid-cols-[1fr_190px_220px] sm:p-4">
        <label className="relative">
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
      <p className="mt-5 text-sm text-slate-500" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {(tool || industry || query) && <button type="button" className="ml-3 font-semibold text-emerald-800 underline underline-offset-4" onClick={() => { setQuery(""); setTool(null); setIndustry(null); }}>Clear filters</button>}
      </p>
      {filtered.length ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      ) : (
        <EmptyState
          className="mt-6"
          title={projects.length === 0 ? "There are no public case studies yet." : "No projects match those filters."}
          description={projects.length === 0
            ? "Share the process you would like to improve and we can discuss a useful next step."
            : "Try another search or clear the selected filters. You can also get in touch to talk through a workflow."}
        />
      )}
    </>
  );
}
