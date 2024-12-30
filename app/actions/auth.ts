"use server";

import { SignupFormSchema, SignupFormState } from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { hashPassword } from "@/app/lib/crypto";
import { createSession } from "@/app/lib/session";
import { profileRedirect } from "@/app/actions/redirect";

export async function signup(
  _: SignupFormState,
  formData: FormData,
): Promise<SignupFormState> {
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, name, password, role } = validatedFields.data;

  const db = await getDb();
  const users = db.collection("users");

  const existingUser = await users.findOne({ email });
  if (existingUser) {
    return {
      errors: {
        email: ["Email already in use"],
      },
    };
  }
  const passwordHash = await hashPassword(password);
  const result = await users.insertOne({ email, name, passwordHash, role });

  if (!result.insertedId) {
    return {
      message: "Failed to create account",
    };
  }

  await createSession(result.insertedId.toString(), role);

  await profileRedirect();
}