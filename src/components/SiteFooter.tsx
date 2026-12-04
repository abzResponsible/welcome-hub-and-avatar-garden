import { Link } from "@tanstack/react-router";

import { LogoMark } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <div className="flex items-center gap-2 text-primary">
          <LogoMark className="size-5" />
          <span className="text-muted-foreground">MyFirstApp · Wedding events</span>
        </div>
        <nav aria-label="Footer" className="flex gap-6">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/dashboard" className="hover:text-foreground">
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  );
}
