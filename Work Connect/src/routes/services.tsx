import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { HardHat, Wrench, Users, Sparkles, Shield, UserSearch, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — ShramSetu Enterprise Staffing" },
      { name: "description", content: "Manpower supply, skilled and unskilled labour, housekeeping, security and end-to-end recruitment services for enterprises." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Users, key: "manpower", bullets: ["Bulk hiring", "24/7 supervision", "PAN-India ready"] },
  { icon: Wrench, key: "skilled", bullets: ["Trade-certified", "Skill-tested", "ITI graduates"] },
  { icon: HardHat, key: "unskilled", bullets: ["Immediate deployment", "ID-verified", "Health-screened"] },
  { icon: Sparkles, key: "housekeeping", bullets: ["Trained teams", "Uniforms provided", "Facility SOPs"] },
  { icon: Shield, key: "security", bullets: ["Licensed guards", "Ex-servicemen", "Female guards"] },
  { icon: UserSearch, key: "recruitment", bullets: ["Executive search", "Volume hiring", "Compliance handled"] },
] as const;

function ServicesPage() {
  const { t } = useI18n();
  return (
    <div>
      <section className="relative overflow-hidden bg-hero border-b">
        <div className="absolute -top-20 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-10 text-center relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/5 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
            Enterprise-grade staffing
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            {t("services.title")}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">{t("services.subtitle")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, key, bullets }, i) => (
            <div
              key={key}
              className="group relative overflow-hidden rounded-3xl bg-card border p-7 card-lift reveal"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl btn-primary-grad mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight">{t(`service.${key}.title`)}</h3>
                <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">
                  {t(`service.${key}.desc`)}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:gap-2.5 transition-all">
                  Enquire now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl relative overflow-hidden p-8 sm:p-12 text-white">
          <div className="absolute inset-0 btn-primary-grad" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">Custom staffing requirement?</h3>
              <p className="text-white/85 mt-1">We build tailored solutions for enterprise clients.</p>
            </div>
            <Link to="/contact">
              <Button size="lg" className="btn-brand h-13 h-14 rounded-full px-7 font-bold">Talk to an expert</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
