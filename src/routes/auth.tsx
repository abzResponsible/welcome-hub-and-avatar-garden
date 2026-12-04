import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { MailCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or register — MyFirstApp" },
      {
        name: "description",
        content: "Sign in to MyFirstApp or register to get your dashboard, profile and avatar.",
      },
      { property: "og:title", content: "Sign in or register — MyFirstApp" },
      {
        property: "og:description",
        content: "Sign in to MyFirstApp or register to get your dashboard, profile and avatar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

const COPY: Record<Mode, { title: string; lead: string; submit: string }> = {
  signin: {
    title: "Welcome back",
    lead: "Sign in to open your dashboard.",
    submit: "Sign in",
  },
  signup: {
    title: "Become a member",
    lead: "Register to get your dashboard, profile and avatar.",
    submit: "Create account",
  },
  forgot: {
    title: "Reset your password",
    lead: "We will email you a link to choose a new password.",
    submit: "Send reset link",
  },
};

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" className="!size-[18px]">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AuthPage() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState<{ email: string; kind: "confirm" | "reset" } | null>(null);

  // Signed-in visitors (including those returning from Google or an email link) go to the dashboard.
  useEffect(() => {
    if (ready && user) void navigate({ to: "/dashboard", replace: true });
  }, [ready, user, navigate]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth`,
            data: { display_name: name.trim() },
          },
        });
        if (error) throw error;
        if (!data.session) setSentTo({ email, kind: "confirm" });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSentTo({ email, kind: "reset" });
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSocial(provider: "google" | "lovable") {
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.error) toast.error("We couldn't sign you in. Please try again.");
  }

  const copy = COPY[mode];

  return (
    <div className="mx-auto w-full max-w-md px-5 py-14 sm:py-20">
      <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9">
        {sentTo ? (
          <div className="text-center">
            <MailCheck className="mx-auto size-9 text-gold" strokeWidth={1.5} />
            <h1 className="mt-4 text-3xl">Check your email</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {sentTo.kind === "confirm"
                ? "We sent a confirmation link to "
                : "If an account exists, we sent a reset link to "}
              <span className="font-semibold text-foreground">{sentTo.email}</span>.
              {sentTo.kind === "confirm" ? " Open it to finish registering." : ""}
            </p>
            <Button
              variant="outline"
              className="mt-6 rounded-full"
              onClick={() => {
                setSentTo(null);
                setMode("signin");
              }}
            >
              Back to sign in
            </Button>
          </div>
        ) : (
          <>
            <h1 className="text-4xl">{copy.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{copy.lead}</p>

            {mode !== "forgot" && (
              <>
                <div className="mt-7 grid gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="btn-google h-10 w-full"
                    onClick={() => void handleSocial("google")}
                  >
                    <GoogleLogo />
                    Continue with Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 w-full"
                    onClick={() => void handleSocial("lovable")}
                  >
                    <LovableMark className="!size-[18px]" />
                    Continue with Lovable
                  </Button>
                </div>
                <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-px flex-1 bg-border" />
                  or with email
                  <span className="h-px flex-1 bg-border" />
                </div>
              </>
            )}

            <form onSubmit={(event) => void handleSubmit(event)} className={mode === "forgot" ? "mt-7 grid gap-4" : "grid gap-4"}>
              {mode === "signup" && (
                <div className="grid gap-2">
                  <Label htmlFor="name">Your name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    maxLength={60}
                    required
                  />
                </div>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
              {mode !== "forgot" && (
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    {mode === "signin" && (
                      <button
                        type="button"
                        onClick={() => setMode("forgot")}
                        className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    minLength={mode === "signup" ? 8 : undefined}
                    required
                  />
                </div>
              )}
              <Button type="submit" disabled={busy} className="mt-1 h-10 rounded-full">
                {busy ? "Please wait…" : copy.submit}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {mode === "signin" ? "New here? " : "Already a member? "}
              <button
                type="button"
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {mode === "signin" ? "Register" : "Sign in"}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
