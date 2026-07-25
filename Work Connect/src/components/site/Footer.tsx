import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, Sparkles, ArrowRight, Twitter } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 bg-[#0B1220] text-white/90">
      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-6 md:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Get hiring insights & new job alerts
            </h3>
            <p className="mt-1 text-white/60">One short email a week. No spam, unsubscribe anytime.</p>
          </div>
          <form
            className="flex w-full items-center gap-2 rounded-full bg-white/5 p-1.5 ring-1 ring-white/10"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              required
              placeholder="you@work.com"
              className="h-12 border-0 bg-transparent text-white placeholder:text-white/40 focus-visible:ring-0"
            />
            <Button type="submit" className="btn-brand h-12 rounded-full px-5 font-bold gap-2">
              Subscribe <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="grid h-10 w-10 place-items-center rounded-2xl btn-primary-grad">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="text-xl font-extrabold tracking-tight">MATA RAMABAI A1 MANPOWER COMPANY</div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed">
            India's trusted enterprise staffing partner. Connecting quality workers with quality workplaces since 2005.
          </p>
          <div className="flex gap-2 mt-5">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/5 hover:bg-brand hover:text-brand-foreground transition-colors ring-1 ring-white/10"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-4">
            {t("footer.quickLinks")}
          </h4>
          <ul className="space-y-2.5 text-[15px]">
            <li><Link to="/" className="text-white/80 hover:text-brand transition-colors">{t("nav.home")}</Link></li>
            <li><Link to="/about" className="text-white/80 hover:text-brand transition-colors">{t("nav.about")}</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-brand transition-colors">{t("nav.services")}</Link></li>
            <li><Link to="/jobs" className="text-white/80 hover:text-brand transition-colors">{t("nav.jobs")}</Link></li>
            <li><Link to="/contact" className="text-white/80 hover:text-brand transition-colors">{t("nav.contact")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-4">Services</h4>
          <ul className="space-y-2.5 text-[15px]">
            <li><Link to="/services" className="text-white/80 hover:text-brand">Manpower Supply</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-brand">Skilled Labour</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-brand">Housekeeping</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-brand">Security Staff</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-brand">Recruitment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-4">{t("nav.contact")}</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2 text-white/70"><MapPin className="h-5 w-5 shrink-0 text-brand" /> {t("footer.address")}</li>
            <li><a href="tel:+919999999999" className="flex gap-2 text-white/80 hover:text-brand"><Phone className="h-5 w-5 text-brand" /> +91 99999 99999</a></li>
            <li><a href="mailto:hello@shramsetu.in" className="flex gap-2 text-white/80 hover:text-brand"><Mail className="h-5 w-5 text-brand" /> hello@shramsetu.in</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-2 text-sm text-white/50">
          <div>© {new Date().getFullYear()} MATA RAMABAI A1 MANPOWER COMPANY Pvt. Ltd. {t("footer.rights")}</div>
          <Link to="/admin-login" className="hover:text-white/80 text-xs">
            {t("footer.admin")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
