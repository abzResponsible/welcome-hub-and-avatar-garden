import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { MemberAvatar } from "@/components/MemberAvatar";
import { RouteError, RouteNotFound } from "@/components/RouteStates";
import { formatJoined, memberName, profileQuery } from "@/lib/profiles";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const Route = createFileRoute("/_authenticated/members/$memberId")({
  head: () => ({
    meta: [
      { title: "Member profile — MyFirstApp" },
      { name: "description", content: "A MyFirstApp member's profile." },
      { property: "og:title", content: "Member profile — MyFirstApp" },
      { property: "og:description", content: "A MyFirstApp member's profile." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: async ({ context, params }) => {
    if (!UUID.test(params.memberId)) throw notFound();
    const profile = await context.queryClient.ensureQueryData(profileQuery(params.memberId));
    if (!profile) throw notFound();
  },
  component: MemberPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function MemberPage() {
  const { memberId } = Route.useParams();
  const { data: profile } = useSuspenseQuery(profileQuery(memberId));
  if (!profile) return <RouteNotFound />;

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 sm:px-8 lg:py-16">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to dashboard
      </Link>
      <div className="mt-8 rounded-3xl border border-border bg-card px-6 py-12 text-center shadow-soft sm:px-12">
        <MemberAvatar
          seed={profile.avatar_seed}
          label={`${memberName(profile)}'s avatar`}
          className="mx-auto size-36 ring-8 ring-background"
        />
        <h1 className="mt-6 text-4xl text-balance">{memberName(profile)}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Member since {formatJoined(profile.created_at)}
        </p>
        <p className="mx-auto mt-6 max-w-md leading-relaxed whitespace-pre-line text-muted-foreground">
          {profile.bio || "This member hasn't written a note yet."}
        </p>
      </div>
    </div>
  );
}
