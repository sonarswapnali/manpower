import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";

export const Route = createFileRoute("/admin-login")({
  head: () => ({
    meta: [
      { title: "Admin Login — ShramSetu" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-2xl bg-card border p-8 shadow-sm">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Lock className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-2xl font-black text-center">Admin / Employer Login</h1>
        <p className="mt-1 text-sm text-muted-foreground text-center">
          For internal staff and partner employers.
        </p>
        <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <Label className="font-bold">Email</Label>
            <Input type="email" className="h-12 mt-1.5" required />
          </div>
          <div>
            <Label className="font-bold">Password</Label>
            <Input type="password" className="h-12 mt-1.5" required />
          </div>
          <Button type="submit" className="w-full h-12 font-bold" size="lg">Login</Button>
        </form>
        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Back to home</Link>
        </div>
      </div>
    </div>
  );
}
