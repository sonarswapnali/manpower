import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Users, Building2, Award, Target, Heart, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ShramSetu — Manpower & Staffing Since 2005" },
      { name: "description", content: "Trusted manpower and staffing agency serving Maharashtra since 2005. 50,000+ workers placed at 500+ enterprises." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  const stats = [
    { icon: Users, value: "50,000+", labelKey: "about.stat.workers" },
    { icon: Building2, value: "500+", labelKey: "about.stat.companies" },
    { icon: Award, value: "20+", labelKey: "about.stat.years" },
  ];
  const values = [
    { icon: Target, title: "Reliability", desc: "We show up. On time. Every time." },
    { icon: Heart, title: "Human First", desc: "Workers are people. We treat them that way." },
    { icon: ShieldCheck, title: "Full Compliance", desc: "PF, ESIC, contracts and audits — always clean." },
  ];
  return (
    <div>
      <section className="relative overflow-hidden bg-hero border-b">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-14 pb-10 text-center relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/5 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
            Est. 2005
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            About <span className="text-gradient">ShramSetu</span>
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">{t("about.subtitle")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-14">
        <div className="prose prose-lg max-w-none space-y-5">
          <p className="text-lg leading-relaxed text-foreground/85">{t("about.p1")}</p>
          <p className="text-lg leading-relaxed text-foreground/85">{t("about.p2")}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={i} className="rounded-3xl bg-card border p-7 text-center card-lift">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl btn-primary-grad">
                <s.icon className="h-6 w-6" />
              </div>
              <div className="mt-4 text-4xl font-black text-gradient">{s.value}</div>
              <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mt-1">{t(s.labelKey)}</div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center">What we stand for</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {values.map((v, i) => (
              <div key={i} className="rounded-2xl bg-card border p-6 card-lift">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/25 text-primary mb-4">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold">{v.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
