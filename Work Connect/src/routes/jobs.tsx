import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { jobs } from "@/lib/jobs";
import { Briefcase, IndianRupee, MapPin, Search, Bookmark, GraduationCap, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Job Openings — ShramSetu" },
      { name: "description", content: "Latest verified job openings for factory workers, drivers, security, housekeeping and skilled labour." },
    ],
  }),
  component: JobsPage,
});

const categories = ["all", "cat.factory", "cat.security", "cat.housekeeping", "cat.driver", "cat.skilled"];
const locations = ["all", "loc.pune", "loc.mumbai", "loc.nashik", "loc.aurangabad"];

function JobsPage() {
  const { t } = useI18n();
  const [cat, setCat] = useState("all");
  const [loc, setLoc] = useState("all");
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (cat === "all" || j.categoryKey === cat) &&
          (loc === "all" || j.locationKey === loc) &&
          (q.trim() === "" || t(j.titleKey).toLowerCase().includes(q.toLowerCase())),
      ),
    [cat, loc, q, t],
  );

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero border-b">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute top-10 right-0 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/5 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
            Live · Updated hourly
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Discover your <span className="text-gradient">next opportunity</span>
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">
            {t("jobs.subtitle")} — {jobs.length}+ verified openings across Maharashtra.
          </p>

          {/* Search bar */}
          <div className="mt-8 mx-auto max-w-3xl">
            <div className="rounded-2xl bg-card border shadow-[0_20px_60px_-30px_rgba(15,118,110,0.35)] p-2 grid gap-2 md:grid-cols-[1.4fr_1fr_1fr_auto]">
              <div className="flex items-center gap-2 rounded-xl bg-secondary/50 px-3">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Job title, e.g. Welder"
                  className="h-12 border-0 bg-transparent focus-visible:ring-0 text-base"
                />
              </div>
              <Select value={cat} onValueChange={setCat}>
                <SelectTrigger className="h-12 rounded-xl bg-secondary/50 border-0 font-semibold"><SelectValue placeholder={t("jobs.filter.category")} /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c} className="text-base py-2.5">
                      {c === "all" ? t("jobs.filter.all") : t(c)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={loc} onValueChange={setLoc}>
                <SelectTrigger className="h-12 rounded-xl bg-secondary/50 border-0 font-semibold"><SelectValue placeholder={t("jobs.filter.location")} /></SelectTrigger>
                <SelectContent>
                  {locations.map((l) => (
                    <SelectItem key={l} value={l} className="text-base py-2.5">
                      {l === "all" ? t("jobs.filter.all") : t(l)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button className="btn-primary-grad h-12 rounded-xl px-6 font-bold gap-2">
                <Search className="h-4 w-4" /> Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-muted-foreground font-semibold">
            Showing <span className="text-foreground font-black">{filtered.length}</span> jobs
          </div>
          <div className="text-sm text-muted-foreground hidden sm:block">Sorted by relevance</div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((j, i) => (
            <div
              key={j.id}
              className="group relative rounded-2xl bg-card border p-6 card-lift reveal"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <button
                onClick={() => setSaved((s) => ({ ...s, [j.id]: !s[j.id] }))}
                aria-label="Bookmark"
                className={`absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full border transition-colors ${
                  saved[j.id] ? "bg-brand text-brand-foreground border-brand" : "bg-secondary text-muted-foreground hover:text-primary"
                }`}
              >
                <Bookmark className={`h-4 w-4 ${saved[j.id] ? "fill-current" : ""}`} />
              </button>

              <div className="flex items-center gap-3 pr-12">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold truncate">{t(j.titleKey)}</h3>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-0.5">
                    {t(j.categoryKey)} · ShramSetu Verified
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                <Meta icon={MapPin} label={t(j.locationKey)} />
                <Meta icon={IndianRupee} label={j.salary} />
                <Meta icon={Clock} label="1-3 yrs exp" />
                <Meta icon={GraduationCap} label="8th pass+" />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide rounded-full bg-accent/25 text-primary px-2.5 py-1">Full-time</span>
                <span className="text-[11px] font-bold uppercase tracking-wide rounded-full bg-secondary text-foreground/70 px-2.5 py-1">PF + ESIC</span>
                <span className="text-[11px] font-bold uppercase tracking-wide rounded-full bg-secondary text-foreground/70 px-2.5 py-1">On-site</span>
              </div>

              <Link to="/apply" className="block mt-6">
                <Button className="btn-primary-grad h-12 w-full rounded-full font-bold gap-2">
                  {t("jobs.apply")} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center text-muted-foreground">
            <div className="text-lg font-bold">No jobs match your filters</div>
            <div className="text-sm mt-1">Try clearing filters or a different search.</div>
          </div>
        )}
      </section>
    </div>
  );
}

function Meta({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground font-semibold">
      <Icon className="h-4 w-4 text-primary" /> {label}
    </span>
  );
}
