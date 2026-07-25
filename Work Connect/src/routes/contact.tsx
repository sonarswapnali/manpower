import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ShramSetu — Talk to a Staffing Expert" },
      { name: "description", content: "Visit our office, call us or send a message. Our staffing team replies within one working hour." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("contact.sent"));
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero border-b">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-10 text-center relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/5 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
            <Clock className="h-3.5 w-3.5" /> Replies within 1 working hour
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Let's <span className="text-gradient">talk staffing</span>
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-xl mx-auto">{t("contact.subtitle")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        {/* Contact tiles */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          <ContactTile icon={Phone} label={t("contact.call")} value="+91 99999 99999" href="tel:+919999999999" tone="primary" />
          <ContactTile icon={MessageCircle} label={t("contact.whatsapp")} value="Chat instantly" href="https://wa.me/919999999999" tone="success" />
          <ContactTile icon={Mail} label={t("contact.email")} value="hello@shramsetu.in" href="mailto:hello@shramsetu.in" tone="brand" />
          <ContactTile icon={MapPin} label={t("contact.address")} value="Pune, Maharashtra" tone="muted" />
        </div>

        {/* Split layout: map + form */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-3xl overflow-hidden border shadow-soft">
            <iframe
              title="Office location"
              src="https://www.google.com/maps?q=Pune,+Maharashtra&output=embed"
              className="w-full h-full min-h-[420px] block"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form onSubmit={onSubmit} className="rounded-3xl bg-card border p-6 sm:p-8 space-y-5 shadow-soft">
            <div>
              <h3 className="text-2xl font-black tracking-tight">Send us a message</h3>
              <p className="text-sm text-muted-foreground mt-1">We reply to every message within one working hour.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label className="text-sm font-bold">{t("contact.name")}</Label>
                <Input required className="h-12 mt-1.5 rounded-xl" />
              </div>
              <div>
                <Label className="text-sm font-bold">{t("contact.phone")}</Label>
                <Input required type="tel" inputMode="tel" className="h-12 mt-1.5 rounded-xl" placeholder="+91" />
              </div>
            </div>
            <div>
              <Label className="text-sm font-bold">Email</Label>
              <Input type="email" className="h-12 mt-1.5 rounded-xl" />
            </div>
            <div>
              <Label className="text-sm font-bold">{t("contact.message")}</Label>
              <Textarea required rows={5} className="mt-1.5 rounded-xl" />
            </div>
            <Button type="submit" size="lg" className="btn-primary-grad w-full h-14 text-base font-bold rounded-full gap-2">
              <Send className="h-4 w-4" /> {t("contact.send")}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}

function ContactTile({
  icon: Icon,
  label,
  value,
  href,
  tone = "primary",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  tone?: "primary" | "brand" | "success" | "muted";
}) {
  const styles: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    brand: "bg-brand/15 text-brand",
    success: "bg-success/15 text-success",
    muted: "bg-secondary text-foreground/70",
  };
  const inner = (
    <div className="group flex items-center gap-4 rounded-2xl bg-card border p-5 card-lift h-full">
      <div className={`grid h-12 w-12 place-items-center rounded-xl shrink-0 ${styles[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-base font-extrabold truncate">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}
