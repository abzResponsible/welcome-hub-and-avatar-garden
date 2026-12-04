import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarHeart, LockKeyhole, Sparkles } from "lucide-react";

import heroReception from "@/assets/hero-reception.webp";
import { MemberAvatar } from "@/components/MemberAvatar";
import { Button } from "@/components/ui/button";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MyFirstApp — Wedding events, beautifully gathered" },
      {
        name: "description",
        content:
          "A calm home for wedding events. Browse freely, then register for your own profile and the members' dashboard.",
      },
      { property: "og:title", content: "MyFirstApp — Wedding events, beautifully gathered" },
      {
        property: "og:description",
        content:
          "A calm home for wedding events. Browse freely, then register for your own profile and the members' dashboard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SAMPLE_SEEDS = ["peony", "juniper", "marigold", "willow", "clementine", "sage"];

const FEATURES = [
  {
    icon: CalendarHeart,
    title: "Made for wedding events",
    body: "From the engagement dinner to the last dance, one welcoming place for everyone involved.",
  },
  {
    icon: LockKeyhole,
    title: "A private members' dashboard",
    body: "Anyone can read about us. The dashboard opens only for people who have registered.",
  },
  {
    icon: Sparkles,
    title: "A profile that is yours",
    body: "Every member gets a profile page and an avatar drawn just for them the moment they join.",
  },
];

function Index() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-20">
        <div>
          <p className="eyebrow">Wedding events</p>
          <h1 className="mt-5 text-5xl leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
            Every celebration, <em className="text-primary">beautifully</em> gathered.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            MyFirstApp is a quiet corner of the internet for wedding events. Look around freely, and
            register when you are ready for your own profile and the members' dashboard.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link to="/auth">Become a member</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-6">
              <Link to="/about">Our story</Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-3 rounded-t-full rounded-b-3xl border border-gold/50" />
          <img
            src={heroReception}
            alt="A long reception table dressed with ivory linen, eucalyptus and candles at golden hour"
            width={960}
            height={1200}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-t-full rounded-b-2xl object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="border-y border-border/70 bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title}>
              <feature.icon className="size-6 text-gold" strokeWidth={1.5} />
              <h2 className="mt-4 text-2xl">{feature.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
        <p className="eyebrow">One of a kind</p>
        <h2 className="mt-4 text-4xl sm:text-5xl">No two avatars are alike</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          When you register, we draw an avatar that belongs to you alone. Here are a few examples.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          {SAMPLE_SEEDS.map((seed) => (
            <MemberAvatar key={seed} seed={seed} className="size-16 ring-4 ring-background shadow-soft" />
          ))}
        </div>
        <Button asChild size="lg" className="mt-10 rounded-full px-8">
          <Link to="/auth">Get your avatar</Link>
        </Button>
      </section>
    </div>
  );
}
