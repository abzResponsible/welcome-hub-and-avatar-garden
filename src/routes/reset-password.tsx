import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a new password — MyFirstApp" },
      { name: "description", content: "Set a new password for your MyFirstApp account." },
      { property: "og:title", content: "Choose a new password — MyFirstApp" },
      { property: "og:description", content: "Set a new password for your MyFirstApp account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  // The emailed link arrives with type=recovery in the address; without it or a session there is nothing to reset.
  const [fromLink, setFromLink] = useState(false);

  useEffect(() => {
    if (window.location.hash.includes("type=recovery")) setFromLink(true);
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Your password has been updated.");
    void navigate({ to: "/dashboard", replace: true });
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 py-14 sm:py-20">
      <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9">
        <h1 className="text-4xl">Choose a new password</h1>
        {!ready || (fromLink && !user) ? (
          <p className="mt-3 text-sm text-muted-foreground">Checking your link…</p>
        ) : user ? (
          <form onSubmit={(event) => void handleSubmit(event)} className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="new-password">New password</Label>
              <Input
                id="new-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            <Button type="submit" disabled={busy} className="h-10 rounded-full">
              {busy ? "Please wait…" : "Save password"}
            </Button>
          </form>
        ) : (
          <>
            <p className="mt-3 text-sm text-muted-foreground">
              This link is no longer valid. Request a new one from the sign-in page.
            </p>
            <Button asChild variant="outline" className="mt-6 rounded-full">
              <Link to="/auth">Back to sign in</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
