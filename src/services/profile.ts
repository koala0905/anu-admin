import { query } from "../lib/db";
import { z } from "zod";

export const saveProfileSchema = z.object({
  user_id: z.uuid(),
  given_name: z.string().trim().min(1).max(50),
  family_name: z.string().trim().min(1).max(50),
  display_name: z.string().trim().min(1).max(50),
});
export type SaveProfileInput = z.infer<typeof saveProfileSchema>;

export type Profile = {
  user_id: string;
  given_name: string;
  family_name: string;
  display_name: string;
  avatar_url: string;
  settings: Record<string, unknown>;
  created_at: Date;
  updated_at: Date;
};

export type ProfileRow = Omit<
  Profile,
  "given_name" | "family_name" | "display_name" | "avatar_url" | "settings"
> & {
  given_name: string | null;
  family_name: string | null;
  display_name: string | null;
  avatar_url: string | null;
  settings: Record<string, unknown> | null;
};

type GetProfilesParams = {
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: string;
  sortOrder: "asc" | "desc";
};

export async function getProfiles(
  params?: GetProfilesParams,
): Promise<Profile[]> {
  const limit = params?.pageSize ?? 20;
  const offset = (params?.page ? params.page - 1 : 0) * limit;
  const { rows } = await query<ProfileRow>(
    `
    SELECT p.*
    FROM public.profiles p 
    ORDER BY created_at DESC
    LIMIT $1
    OFFSET $2;
    `,
    [limit, offset],
  );

  return rows.map((row) => ({
    ...row,
    given_name: row.given_name ?? "",
    family_name: row.family_name ?? "",
    display_name: row.display_name ?? "",
    avatar_url: row.avatar_url
      ? `${row.avatar_url}?v=${row.updated_at.getTime()}`
      : "http://s3.traefik.me/public/avatar/default.png",
    settings: row.settings ?? {},
  }));
}

export async function updateProfile({
  user_id,
  given_name,
  family_name,
  display_name,
}: {
  user_id: string;
  given_name: string;
  family_name: string;
  display_name: string;
}) {
  const result = await query(
    `
        UPDATE public.profiles
        SET
            given_name = $1,
            family_name = $2,
            display_name = $3,
            updated_at = NOW()
        WHERE user_id = $4
        RETURNING user_id, given_name, family_name, display_name, updated_at;
        `,
    [given_name, family_name, display_name, user_id],
  );

  if (result.rowCount === 0) {
    throw new Error("Profile not found");
  }

  return result.rows[0];
}
