import { Link } from "@tanstack/react-router";
import { Menu, X, UserPlus, Send, Globe, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n, languages, type Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/services", label: t("nav.services") },
    { to: "/jobs", label: t("nav.jobs") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-black/5 shadow-[0_6px_24px_-16px_rgba(15,23,42,0.25)]"
          : "bg-background/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 h-18 py-3 sm:h-20 lg:flex lg:justify-between">
          <Link to="/" className="flex items-center gap-3 min-w-0 shrink-0" onClick={() => setOpen(false)}>
            <div className="relative grid h-11 w-11 place-items-center rounded-2xl btn-primary-grad shrink-0">
              <Sparkles className="h-5 w-5" />
              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-brand ring-2 ring-background" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-display text-lg font-extrabold tracking-tight truncate">
                MATA RAMABAI A1
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground font-semibold truncate">
                MANPOWER COMPANY
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative rounded-lg px-3.5 py-2 text-[15px] font-semibold text-foreground/75 hover:text-foreground transition-colors"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-10 gap-2 font-semibold rounded-full px-3" aria-label="Language">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline text-sm">
                    {languages.find((l) => l.code === lang)?.label}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-40 rounded-xl">
                {languages.map((l) => (
                  <DropdownMenuItem
                    key={l.code}
                    onClick={() => setLang(l.code as Lang)}
                    className="text-base py-2.5 rounded-lg"
                  >
                    <span className="mr-2">{l.flag}</span>
                    {l.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/admin-login" className="hidden md:inline-flex">
              <Button size="sm" variant="ghost" className="h-10 gap-2 font-semibold rounded-full">
                <Send className="h-4 w-4" /> {t("nav.post")}
              </Button>
            </Link>
            <Link to="/apply" className="hidden md:inline-flex">
              <Button size="sm" className="btn-brand h-10 gap-2 font-bold rounded-full px-4">
                <UserPlus className="h-4 w-4" /> {t("nav.apply")}
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-10 w-10 rounded-full border"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t py-3 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-semibold hover:bg-secondary"
                activeProps={{ className: "bg-secondary text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <Link to="/apply" onClick={() => setOpen(false)}>
                <Button size="lg" className="btn-brand w-full h-12 gap-2 font-bold rounded-full">
                  <UserPlus className="h-5 w-5" /> {t("nav.apply")}
                </Button>
              </Link>
              <Link to="/admin-login" onClick={() => setOpen(false)}>
                <Button size="lg" variant="outline" className="w-full h-12 gap-2 font-bold rounded-full border-2">
                  <Send className="h-5 w-5" /> {t("nav.post")}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
