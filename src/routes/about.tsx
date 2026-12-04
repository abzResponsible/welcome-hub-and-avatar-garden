import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MyFirstApp" },
      {
        name: "description",
        content: "What MyFirstApp is, who it is for, and how membership works for wedding events.",
      },
      { property: "og:title", content: "About — MyFirstApp" },
      {
        property: "og:description",
        content: "What MyFirstApp is, who it is for, and how membership works for wedding events.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const PRINCIPLES = [
  {
    title: "Open door",
    body: "The home and about pages are open to everybody. No account is needed to look around.",
  },
  {
    title: "Members only where it matters",
    body: "The dashboard and member profiles are visible only to people who have registered and signed in.",
  },
  {
    title: "Everyone is recognisable",
    body: "Each member has a profile page with a name, a short note and an avatar no one else shares.",
  },
];

function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
      <p className="eyebrow">About</p>
      <h1 className="mt-5 text-5xl leading-tight text-balance sm:text-6xl">
        A gentler way to gather people around a wedding.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        MyFirstApp is a small, focused space for wedding events. It keeps the public pages simple
        and welcoming, and gives registered members a private dashboard and a profile of their own.
      </p>

      <div className="mt-14 divide-y divide-border border-y border-border">
        {PRINCIPLES.map((item, index) => (
          <div key={item.title} className="grid gap-2 py-7 sm:grid-cols-[4rem_1fr_1.4fr] sm:gap-6">
            <span className="font-display text-2xl text-gold">0{index + 1}</span>
            <h2 className="text-2xl">{item.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-accent px-7 py-9 sm:px-10">
        <h2 className="text-3xl text-accent-foreground">Ready to join?</h2>
        <p className="mt-2 max-w-xl text-sm text-accent-foreground/80">
          Registering takes a minute. You will get your dashboard, your profile page and your own
          avatar straight away.
        </p>
        <Button asChild className="mt-6 rounded-full px-7">
          <Link to="/auth">Become a member</Link>
        </Button>
      </div>
    </div>
  );
}
