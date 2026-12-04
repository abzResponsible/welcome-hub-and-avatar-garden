import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { MemberAvatar } from "@/components/MemberAvatar";
import { RouteError, RouteNotFound } from "@/components/RouteStates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  formatJoined,
  memberName,
  profileFormSchema,
  profileQuery,
  updateProfile,
  type ProfileForm,
} from "@/lib/profiles";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "My profile — MyFirstApp" },
      { name: "description", content: "Your MyFirstApp profile and avatar." },
      { property: "og:title", content: "My profile — MyFirstApp" },
      { property: "og:description", content: "Your MyFirstApp profile and avatar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery(context.user.id)),
  component: ProfilePage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function ProfilePage() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery(user.id));
  const [name, setName] = useState(profile?.display_name ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");

  const save = useMutation({
    mutationFn: (values: ProfileForm) => updateProfile(user.id, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["profiles"] });
      toast.success("Profile saved.");
    },
    onError: () => toast.error("We couldn't save your profile. Please try again."),
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = profileFormSchema.safeParse({ display_name: name, bio });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    save.mutate(parsed.data);
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      <p className="eyebrow">My profile</p>
      <div className="mt-6 grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
        <div className="flex flex-col items-center text-center md:w-56">
          <MemberAvatar
            seed={profile?.avatar_seed ?? user.id}
            label="Your unique avatar"
            className="size-40 ring-8 ring-card shadow-soft"
          />
          <h1 className="mt-5 text-3xl text-balance">{memberName(profile)}</h1>
          <p className="mt-1 max-w-full truncate text-sm text-muted-foreground">{user.email}</p>
          {profile && (
            <p className="mt-3 text-xs text-muted-foreground">
              Member since {formatJoined(profile.created_at)}
            </p>
          )}
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            This avatar was drawn for you when you registered. No other member has the same one.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid content-start gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <h2 className="text-2xl">Your details</h2>
          <div className="grid gap-2">
            <Label htmlFor="display-name">Name</Label>
            <Input
              id="display-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bio">A short note about you</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={500}
              rows={5}
              placeholder="For example: friend of the couple, maid of honour, planner…"
            />
            <p className="text-right text-xs text-muted-foreground">{bio.length}/500</p>
          </div>
          <Button type="submit" disabled={save.isPending} className="justify-self-start rounded-full px-7">
            {save.isPending ? "Saving…" : "Save changes"}
          </Button>
        </form>
      </div>
    </div>
  );
}
