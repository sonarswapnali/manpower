import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  HardHat,
  Wrench,
  Users,
  Sparkles,
  Shield,
  UserSearch,
  MapPin,
  IndianRupee,
  Briefcase,
  Star,
  CheckCircle2,
  Building2,
  Clock,
  Award,
  Quote,
  TrendingUp,
  ShieldCheck,
  Linkedin,
  Twitter,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { jobs } from "@/lib/jobs";
import heroImg from "@/assets/hero-workers.jpg";
import d1 from "@/assets/suman.png";
import d2 from "@/assets/santosh.png";
import d3 from "@/assets/monika.png";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShramSetu — India's Premium Manpower & Staffing Platform" },
      { name: "description", content: "Hire vetted workers or find your next job in minutes. Trusted by 500+ enterprises across Maharashtra since 2005." },
      { property: "og:title", content: "ShramSetu — Premium Manpower & Staffing" },
      { property: "og:description", content: "Enterprise-grade staffing. Vetted workers. Fast placement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Users, key: "manpower" },
  { icon: Wrench, key: "skilled" },
  { icon: HardHat, key: "unskilled" },
  { icon: Sparkles, key: "housekeeping" },
  { icon: Shield, key: "security" },
  { icon: UserSearch, key: "recruitment" },
] as const;

const directors = [
  // `pos` is the CSS `object-position` value for fine-tuning the crop (e.g. "center 30%", "50% 40%").
  // Adjust these values so faces sit nicely inside the circular crop.
  { img: d1, nameKey: "director.1.name", roleKey: "director.1.role", pos: "center 20%" },
  { img: d2, nameKey: "director.2.name", roleKey: "director.2.role", pos: "center 25%" },
  { img: d3, nameKey: "director.3.name", roleKey: "director.3.role", pos: "center 15%" },
];

const whyChoose = [
  { icon: ShieldCheck, title: "Verified Workforce", desc: "Every worker is ID-verified, background-checked and skill-tested." },
  { icon: Clock, title: "48-Hour Placement", desc: "Fast turnaround for urgent factory, site and service requirements." },
  { icon: Award, title: "20+ Years of Trust", desc: "Two decades serving India's largest manufacturers and enterprises." },
  { icon: TrendingUp, title: "End-to-End HR", desc: "Payroll, compliance, PF, ESIC and on-site supervision — all handled." },
];

const testimonials = [
  {
    quote: "ShramSetu placed 120 skilled workers on our Pune line in under a week. Zero attrition in the first quarter.",
    name: "Meera Kulkarni",
    role: "Plant HR Head, AutoParts India",
    rating: 5,
  },
  {
    quote: "The most professional staffing partner we've worked with. Compliance and payroll are always clean.",
    name: "Rohit Mehta",
    role: "COO, Aster Facility Services",
    rating: 5,
  },
  {
    quote: "I got a factory job in Pune within 3 days of applying. The team called and helped me at every step.",
    name: "Suresh Yadav",
    role: "Machine Operator",
    rating: 5,
  },
];

function HomePage() {
  const { t } = useI18n();
  const featured = jobs.slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 -z-0">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:items-center">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/5 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground">
                <CheckCircle2 className="h-3 w-3" />
              </span>
              Trusted by 500+ enterprises since 2005
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl lg:text-[3.6rem] font-black leading-[1.05] tracking-tight">
              India's premium <span className="text-gradient">manpower</span> &<br className="hidden sm:block" /> recruitment platform.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Hire ID-verified workers in 48 hours, or find your next job in minutes.
              Enterprise-grade staffing built for factories, sites, hotels and offices.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/jobs">
                <Button size="lg" className="btn-primary-grad h-14 px-7 text-base font-bold gap-2 rounded-full w-full sm:w-auto">
                  <Briefcase className="h-5 w-5" /> Find Jobs
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" className="btn-brand h-14 px-7 text-base font-bold gap-2 rounded-full w-full sm:w-auto">
                  Hire Workers <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              <span className="opacity-70">ISO 9001</span>
              <span className="opacity-70">MSME Certified</span>
              <span className="opacity-70">GST Registered</span>
              <span className="opacity-70">PF & ESIC</span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mt-12 lg:mt-0">
            <div className="relative rounded-[28px] overflow-hidden ring-1 ring-black/5 shadow-[0_30px_80px_-30px_rgba(15,118,110,0.45)]">
              <img
                src={heroImg}
                alt="Skilled workers on-site"
                width={1200}
                height={1400}
                className="h-[420px] sm:h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Floating stat cards */}
            <div className="absolute -left-3 sm:-left-8 top-8 glass rounded-2xl p-4 shadow-lg float-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-black text-foreground">50,000+</div>
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Workers Placed</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 sm:-right-6 bottom-10 glass rounded-2xl p-4 shadow-lg float-soft" style={{ animationDelay: "1.5s" }}>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-brand-foreground">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-black text-foreground">500+</div>
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Enterprise Clients</div>
                </div>
              </div>
            </div>

            <div className="absolute right-6 -top-4 glass rounded-full px-4 py-2 shadow-lg text-xs font-bold flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-brand text-brand" />
              4.9 / 5 · 2.3k reviews
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="What we do" title={t("services.title")} subtitle={t("services.subtitle")} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, key }, i) => (
              <div
                key={key}
                className="group relative overflow-hidden rounded-2xl bg-card border p-7 card-lift reveal"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="absolute -top-14 -right-14 h-40 w-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                <div className="relative">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl btn-primary-grad mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight">{t(`service.${key}.title`)}</h3>
                  <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">
                    {t(`service.${key}.desc`)}
                  </p>
                  <Link
                    to="/services"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:gap-2.5 transition-all"
                  >
                    Read more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOBS */}
      <section className="section-pad bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Live openings</div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">{t("jobs.title")}</h2>
              <p className="mt-1 text-muted-foreground">{t("jobs.subtitle")}</p>
            </div>
            <Link to="/jobs">
              <Button variant="outline" className="h-11 rounded-full border-2 font-bold gap-2">
                {t("jobs.viewAll")} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((j) => (
              <JobPreviewCard key={j.id} job={j} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="Why ShramSetu" title="Built for enterprises. Loved by workers." subtitle="Two decades of trust, delivered through modern technology and human care." />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((w, i) => (
              <div key={i} className="rounded-2xl bg-card border p-6 card-lift">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/20 text-primary mb-4">
                  <w.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-extrabold">{w.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>

          {/* Counters */}
          <div className="mt-12 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 btn-primary-grad opacity-95" />
            <div className="relative grid gap-6 sm:grid-cols-4 p-8 sm:p-10 text-white">
              <Counter end={50000} suffix="+" label="Workers Placed" />
              <Counter end={500} suffix="+" label="Enterprise Clients" />
              <Counter end={20} suffix="+" label="Years of Trust" />
              <Counter end={98} suffix="%" label="Client Retention" />
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="section-pad bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="Leadership" title={t("directors.title")} subtitle={t("directors.subtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
            {directors.map((d, i) => (
              <div key={i} className="group rounded-3xl bg-card border p-6 text-center card-lift w-64 sm:w-72 lg:w-80">
                <div className="relative mx-auto h-44 w-44">
                  <div className="absolute inset-0 rounded-full btn-primary-grad blur-xl opacity-40 group-hover:opacity-70 transition-opacity" />
                  <img
                    src={d.img}
                    alt={t(d.nameKey)}
                    width={900}
                    height={900}
                    loading="lazy"
                    className="relative mx-auto h-44 w-44 rounded-full object-cover object-center ring-4 ring-white shadow-lg"
                    style={{ objectPosition: (d as any).pos ?? "center center" }}
                  />
                </div>
                <h3 className="mt-4 text-lg font-extrabold">{t(d.nameKey)}</h3>
                <p className="text-sm text-primary font-semibold">{t(d.roleKey)}</p>
                <div className="mt-4 flex items-center justify-center gap-2">
                  {[Linkedin, Twitter].map((Icon, k) => (
                    <a key={k} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-foreground/70 hover:bg-primary hover:text-primary-foreground transition-colors">
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="Testimonials" title="Trusted by leaders. Loved by workers." subtitle="What our clients and candidates say" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((tst, i) => (
              <div key={i} className="rounded-3xl bg-card border p-7 card-lift relative">
                <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/15" />
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: tst.rating }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-brand text-brand" />
                  ))}
                </div>
                <p className="text-[15px] leading-relaxed text-foreground">"{tst.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full btn-primary-grad text-lg font-black">
                    {tst.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{tst.name}</div>
                    <div className="text-xs text-muted-foreground">{tst.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-14 text-white">
            <div className="absolute inset-0 btn-primary-grad" />
            <div className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <div className="relative grid gap-6 md:grid-cols-[1.4fr_1fr] items-center">
              <div>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight">Ready to build your workforce?</h3>
                <p className="mt-2 text-white/85 max-w-xl">
                  Talk to our staffing experts. Get a shortlist of vetted candidates in 24 hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row md:justify-end gap-3">
                <Link to="/contact"><Button size="lg" className="btn-brand h-13 h-14 px-6 rounded-full font-bold w-full sm:w-auto">Hire Workers</Button></Link>
                <Link to="/apply"><Button size="lg" variant="outline" className="h-14 px-6 rounded-full font-bold border-2 border-white/60 bg-white/10 text-white hover:bg-white hover:text-primary w-full sm:w-auto">Apply for a Job</Button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle: string }) {
  return (
    <div className="mb-12 text-center max-w-2xl mx-auto">
      {eyebrow && (
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</div>
      )}
      <h2 className="mt-2 text-3xl sm:text-4xl font-black text-foreground tracking-tight">{title}</h2>
      <p className="mt-3 text-base sm:text-lg text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function JobPreviewCard({ job, t }: { job: (typeof jobs)[number]; t: (k: string) => string }) {
  return (
    <div className="group rounded-2xl bg-card border p-6 card-lift">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Briefcase className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold truncate">{t(job.titleKey)}</h3>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
              {t(job.categoryKey)}
            </div>
          </div>
        </div>
        <span className="rounded-full bg-accent/25 text-primary text-[11px] font-bold px-2.5 py-1 uppercase tracking-wide">
          Full-time
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 text-muted-foreground"><MapPin className="h-4 w-4" /> {t(job.locationKey)}</span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground"><IndianRupee className="h-4 w-4" /> {job.salary}</span>
      </div>
      <Link to="/apply" className="block mt-5">
        <Button className="btn-primary-grad h-11 w-full rounded-full font-bold gap-2">
          {t("jobs.apply")} <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </div>
  );
}

function Counter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1400;
            const start = performance.now();
            const step = (now: number) => {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(end * eased));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl font-black tracking-tight">
        {val.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-bold uppercase tracking-[0.15em] text-white/80">{label}</div>
    </div>
  );
}
