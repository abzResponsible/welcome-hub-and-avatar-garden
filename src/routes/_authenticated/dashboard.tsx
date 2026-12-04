import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { MemberAvatar } from "@/components/MemberAvatar";
import { RouteError, RouteNotFound } from "@/components/RouteStates";
import { Button } from "@/components/ui/button";
import { formatJoined, memberName, membersQuery, profileQuery } from "@/lib/profiles";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — MyFirstApp" },
      { name: "description", content: "Your private MyFirstApp members' dashboard." },
      { property: "og:title", content: "Dashboard — MyFirstApp" },
      { property: "og:description", content: "Your private MyFirstApp members' dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(profileQuery(context.user.id)),
      context.queryClient.ensureQueryData(membersQuery()),
    ]);
  },
  component: Dashboard,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const { data: profile } = useSuspenseQuery(profileQuery(user.id));
  const { data: directory } = useSuspenseQuery(membersQuery());
  const others = directory.members.filter((member) => member.id !== user.id);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <p className="eyebrow">Members' dashboard</p>
      <h1 className="mt-4 text-4xl text-balance sm:text-5xl">Welcome, {memberName(profile)}</h1>
      <p className="mt-3 text-muted-foreground">
        This page is only visible to registered members who are signed in.
      </p>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <MemberAvatar seed={profile?.avatar_seed ?? user.id} className="size-20" />
          <div className="min-w-0">
            <p className="truncate font-display text-2xl">{memberName(profile)}</p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            <Button asChild variant="link" className="mt-1 h-auto p-0">
              <Link to="/profile">
                View my profile <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Registered members</p>
          <p className="mt-2 font-display text-5xl text-primary">{directory.total}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Member since</p>
          <p className="mt-2 font-display text-3xl">
            {profile ? formatJoined(profile.created_at) : "Today"}
          </p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-3xl">Fellow members</h2>
        {others.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
            You are the first one here. Other members will appear as they register.
          </p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((member) => (
              <li key={member.id}>
                <Link
                  to="/members/$memberId"
                  params={{ memberId: member.id }}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-gold hover:shadow-soft"
                >
                  <MemberAvatar seed={member.avatar_seed} className="size-12" />
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{memberName(member)}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      Joined {formatJoined(member.created_at)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
