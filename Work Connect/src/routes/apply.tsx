import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { jobs } from "@/lib/jobs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Apply for a Job — ShramSetu" },
      { name: "description", content: "Apply for verified jobs in minutes. Upload your resume and our team will call you within 24 hours." },
    ],
  }),
  component: ApplyPage,
});

function ApplyPage() {
  const { t } = useI18n();
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success(t("apply.success"));
  };

  return (
    <div className="relative overflow-hidden bg-hero min-h-[calc(100dvh-5rem)]">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6 py-14">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 ring-1 ring-black/5 px-3 py-1.5 text-xs font-bold text-primary backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Fast · Free · Verified
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight">{t("apply.title")}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{t("apply.subtitle")}</p>
        </div>

        {submitted ? (
          <div className="rounded-3xl bg-card border p-10 text-center shadow-soft">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl btn-primary-grad">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-5 text-2xl font-black">{t("apply.success")}</p>
            <p className="mt-2 text-muted-foreground">Our team will call you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="rounded-3xl bg-card border p-6 sm:p-8 space-y-5 shadow-soft">
            <div>
              <Label className="text-sm font-bold">{t("apply.name")}</Label>
              <Input required className="mt-1.5 rounded-xl" style={{ height: 52 }} />
            </div>
            <div>
              <Label className="text-sm font-bold">{t("apply.phone")}</Label>
              <Input required type="tel" inputMode="tel" className="mt-1.5 rounded-xl" style={{ height: 52 }} placeholder="+91" />
            </div>
            <div>
              <Label className="text-sm font-bold">{t("apply.job")}</Label>
              <Select>
                <SelectTrigger className="mt-1.5 rounded-xl" style={{ height: 52 }}><SelectValue placeholder="—" /></SelectTrigger>
                <SelectContent>
                  {jobs.map((j) => (
                    <SelectItem key={j.id} value={j.id} className="text-base py-2.5">{t(j.titleKey)}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-bold">{t("apply.resume")}</Label>
              <label className="mt-1.5 flex items-center justify-center gap-3 rounded-xl border-2 border-dashed border-input bg-secondary/40 cursor-pointer hover:bg-secondary hover:border-primary/50 text-base font-semibold transition-colors" style={{ height: 52 }}>
                <Upload className="h-5 w-5 text-primary" />
                <span>{fileName ?? t("apply.chooseFile")}</span>
                <input
                  type="file"
                  accept="application/pdf,image/*"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
              </label>
            </div>
            <Button type="submit" size="lg" className="btn-primary-grad w-full h-14 text-base font-bold rounded-full">
              {t("apply.submit")}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
