import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="text-3xl">This page didn't load</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Something went wrong while fetching your details. Please try again.
      </p>
      <Button
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="text-3xl">We couldn't find that member</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The profile may have been removed, or the link is incorrect.
      </p>
      <Button asChild className="mt-6">
        <Link to="/dashboard">Back to dashboard</Link>
      </Button>
    </div>
  );
}
