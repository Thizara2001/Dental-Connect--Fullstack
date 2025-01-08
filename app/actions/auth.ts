"use server";

import {
  DbDentist,
  DbPatient,
  DbUser,
  LoginFormState,
  LoginSchema,
  SignupFormState,
  SignupSchema,
} from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { comparePassword, hashPassword } from "@/app/lib/crypto";
import { createSession, deleteSession } from "@/app/lib/session";
import { dashboardRedirect } from "@/app/actions/redirect";
import { redirect } from "next/navigation";

export async function signup(
  _: SignupFormState,
  formData: FormData,
): Promise<SignupFormState> {
  const validatedFields = SignupSchema.safeParse({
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
  const users = db.collection<DbUser>("users");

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

  if (role === "dentist") {
    const dentists = db.collection<DbDentist>("dentists");

    await dentists.insertOne({
      userId: result.insertedId,
      fullName: name,
      dob: "",
      address: {
        line1: "",
        line2: "",
        city: "",
        state: "",
        country: "",
      },
      phoneNumbers: [{ number: "" }],
      race: "",
      clinics: [],
    });
  } else if (role === "patient") {
    const patients = db.collection<DbPatient>("patients");

    await patients.insertOne({
      userId: result.insertedId,
      fullName: name,
      dob: "",
      address: {
        line1: "",
        line2: "",
        city: "",
        state: "",
        country: "",
      },
      phoneNumbers: [{ number: "" }],
      race: "",
    });
  }

  await dashboardRedirect();
}

export async function login(
  _: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const validatedFields = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;

  const db = await getDb();
  const users = db.collection<DbUser>("users");

  const user = await users.findOne({ email });

  if (!user) {
    return {
      message: "Username or password is incorrect",
    };
  }

  const passwordMatch = await comparePassword(password, user.passwordHash);

  if (!passwordMatch) {
    return {
      message: "Username or password is incorrect",
    };
  }

  await createSession(user._id.toString(), user.role);

  await dashboardRedirect();
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
