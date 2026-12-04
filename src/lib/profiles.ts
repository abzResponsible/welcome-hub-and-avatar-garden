import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Profile = Pick<
  Database["public"]["Tables"]["profiles"]["Row"],
  "id" | "display_name" | "bio" | "avatar_seed" | "created_at"
>;

const COLUMNS = "id, display_name, bio, avatar_seed, created_at";

export const profileFormSchema = z.object({
  display_name: z
    .string()
    .trim()
    .min(1, "Please enter a name.")
    .max(60, "Keep your name under 60 characters."),
  bio: z.string().trim().max(500, "Keep your note under 500 characters."),
});
export type ProfileForm = z.infer<typeof profileFormSchema>;

// Profiles are readable by signed-in members only, so these queries run in the
// browser with the member's session (never during server rendering).
export const profileQuery = (id: string) =>
  queryOptions({
    queryKey: ["profiles", "detail", id],
    queryFn: async (): Promise<Profile | null> => {
      const { data, error } = await supabase
        .from("profiles")
        .select(COLUMNS)
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const membersQuery = () =>
  queryOptions({
    queryKey: ["profiles", "list"],
    queryFn: async (): Promise<{ members: Profile[]; total: number }> => {
      const { data, error, count } = await supabase
        .from("profiles")
        .select(COLUMNS, { count: "exact" })
        .order("created_at", { ascending: false })
        .limit(48);
      if (error) throw error;
      return { members: data, total: count ?? data.length };
    },
  });

export async function updateProfile(id: string, values: ProfileForm) {
  const { error } = await supabase.from("profiles").update(values).eq("id", id);
  if (error) throw error;
}

export function memberName(profile: Pick<Profile, "display_name"> | null | undefined) {
  return profile?.display_name.trim() || "Member";
}

export function formatJoined(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
