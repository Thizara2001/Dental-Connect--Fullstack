"use server";

import {
  Patient,
  PatientProfileFormSchema,
  PatientProfileFormResult,
  DentistProfileFormSchema,
  Dentist,
  DentistProfileFormResult,
} from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { getSession } from "@/app/lib/dal";
import { ObjectId } from "bson";
import { redirect } from "next/navigation";

export async function updatePatientProfile(
  formData: Patient,
): Promise<PatientProfileFormResult> {
  const { userId, role } = await getSession();

  if (role !== "patient") {
    redirect("/login");
  }

  const validatedFields = PatientProfileFormSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
    };
  }

  const db = await getDb();
  const patients = db.collection("patients");

  const result = await patients.updateOne(
    { userId: new ObjectId(userId) },
    { $set: formData },
    { upsert: true },
  );

  if (!result.acknowledged) {
    return {
      message: "Failed to update profile",
    };
  }

  return {
    message: "Profile updated",
  };
}

export async function updateDentistProfile(
  formData: Dentist,
): Promise<DentistProfileFormResult> {
  const { userId, role } = await getSession();

  if (role !== "dentist") {
    redirect("/login");
  }

  const validatedFields = DentistProfileFormSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
    };
  }

  const db = await getDb();
  const dentists = db.collection("dentists");

  const result = await dentists.updateOne(
    { userId: new ObjectId(userId) },
    { $set: formData },
    { upsert: true },
  );

  if (!result.acknowledged) {
    return {
      message: "Failed to update profile",
    };
  }

  return {
    message: "Profile updated",
  };
}
