import { query } from "../lib/db";

type GetParams = {
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: string;
  sortOrder: "asc" | "desc";
};

export type UserDetails = {
  user_id: string;
  username: string;
  email: string;
  email_verified: boolean;
  given_name: string;
  family_name: string;
  display_name: string;
  avatar_url: string;
  settings: Record<string, unknown>;
};

export async function getUserDetails(
  params?: GetParams,
): Promise<UserDetails[]> {
  const limit = params?.pageSize ?? 20;
  const offset = (params?.page ? params.page - 1 : 0) * limit;
  const { rows } = await query(
    `
    SELECT u.id, u.username, u.email, u.email_verified, p.given_name, p.family_name, p.display_name, p.avatar_url, p.settings, p.updated_at
    FROM public.profiles p
    JOIN public.users u ON p.user_id = u.id
    ORDER BY u.created_at DESC
    LIMIT $1
    OFFSET $2;
    `,
    [limit, offset],
  );

  return rows.map((row) => ({
    user_id: row.id,
    username: row.username,
    email: row.email,
    email_verified: row.email_verified,
    given_name: row.given_name ?? "",
    family_name: row.family_name ?? "",
    display_name: row.display_name ?? "",
    avatar_url: row.avatar_url
      ? `${row.avatar_url}?v=${row.updated_at.getTime()}`
      : "http://s3.traefik.me/public/avatar/default.png",
    settings: row.settings ?? {},
  }));
}
