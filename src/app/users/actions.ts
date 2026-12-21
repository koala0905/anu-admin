"use server";
import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { saveProfileSchema, updateProfile } from "@/services/profile";

export async function saveProfile(formData: unknown) {
  await requireSession();
  const validation = saveProfileSchema.safeParse(formData);
  if (!validation.success) {
    return {
      success: false,
      error: "VALIDATION_ERROR",
      issues: z.treeifyError(validation.error),
    };
  }

  console.log(
    "Saving profile for user:",
    validation.data.user_id,
    validation.data,
  );

  const result = await updateProfile({
    user_id: validation.data.user_id,
    given_name: validation.data.given_name,
    family_name: validation.data.family_name,
    display_name: validation.data.display_name,
  });

  return {
    success: result.rowsAffected === 1,
  };
}
