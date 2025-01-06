"use server";

import {
  AdminProfile,
  AdminProfileSchema,
  DbClinic,
  DbDentist,
  DbPatient,
  DentistProfileFormResult,
  PatientProfileFormResult,
  UpdateDentistProfile,
  UpdateDentistProfileSchema,
  UpdatePatientProfile,
  UpdatePatientProfileSchema,
} from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { getSession } from "@/app/lib/dal";
import { ObjectId } from "bson";
import { redirect } from "next/navigation";

export async function updatePatientProfile(
  data: UpdatePatientProfile,
): Promise<PatientProfileFormResult> {
  const { userId, role } = await getSession();

  if (role !== "patient") {
    redirect("/login");
  }

  const validatedFields = UpdatePatientProfileSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
    };
  }

  const db = await getDb();
  const patients = db.collection<DbPatient>("patients");

  const result = await patients.updateOne(
    { userId: new ObjectId(userId) },
    { $set: data },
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
  data: UpdateDentistProfile,
): Promise<DentistProfileFormResult> {
  const { userId, role } = await getSession();

  if (role !== "dentist") {
    redirect("/login");
  }

  const validatedFields = UpdateDentistProfileSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
    };
  }

  const db = await getDb();
  const clinics = db.collection<DbClinic>("clinics");

  const clinicUpdates = data.clinics.map(async (clinic) => {
    const { _id, ...clinicData } = clinic;
    if (_id) {
      await clinics.updateOne(
        { _id: new ObjectId(_id) },
        { $set: clinicData },
        { upsert: true },
      );
    } else {
      const { insertedId } = await clinics.insertOne(clinicData);
      clinic._id = insertedId.toString();
    }
  });

  await Promise.all(clinicUpdates);

  const dentists = db.collection<DbDentist>("dentists");

  const updatedDentistData = {
    ...data,
    clinics: data.clinics.map((clinic) => new ObjectId(clinic._id)),
  };

  const result = await dentists.updateOne(
    { userId: new ObjectId(userId) },
    { $set: updatedDentistData },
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

export async function updateAdminProfile(data: AdminProfile) {
  const { userId, role } = await getSession();

  if (role !== "admin") {
    redirect("/login");
  }

  const validatedFields = AdminProfileSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues,
    };
  }

  const db = await getDb();
  const admins = db.collection<AdminProfile>("admins");

  const result = await admins.updateOne(
    { userId: new ObjectId(userId) },
    { $set: data },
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
