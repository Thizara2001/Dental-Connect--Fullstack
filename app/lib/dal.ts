"use server";

import { verifySession } from "@/app/lib/session";
import { redirect } from "next/navigation";
import getDb from "@/app/lib/db";
import {
  DbDentist,
  DbPatient,
  DbSchedule,
  DentistProfile,
  PatientProfile,
  ScheduleWithId,
} from "@/app/lib/definitions";
import { ObjectId } from "bson";

export async function getSession() {
  const session = await verifySession();
  if (!session.isAuth) {
    redirect("/login");
  }
  return session;
}

export async function getPatient(): Promise<PatientProfile> {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth || role !== "patient") {
    redirect("/login");
  }
  const db = await getDb();
  const patients = db.collection<DbPatient>("patients");
  const result = await patients.findOne<PatientProfile>(
    { userId: new ObjectId(userId) },
    { projection: { _id: 0, userId: 0 } },
  );
  return (
    result ?? {
      fullName: "",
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
      medicalConditions: [{ condition: "", notes: "" }],
      insurances: [
        { policyNumber: "", provider: "", nickname: "", policyHolder: "" },
      ],
    }
  );
}

export async function getDentist(): Promise<DentistProfile> {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth || role !== "dentist") {
    redirect("/login");
  }
  const db = await getDb();
  const dentists = db.collection<DbDentist>("dentists");
  const result = await dentists.findOne<DentistProfile>(
    { userId: new ObjectId(userId) },
    { projection: { _id: 0, userId: 0 } },
  );
  return (
    result ?? {
      fullName: "",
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
      clinics: [
        {
          name: "",
          address: {
            line1: "",
            line2: "",
            city: "",
            state: "",
            country: "",
          },
          phoneNumber: { number: "" },
        },
      ],
      specialties: [{ speciality: "", description: "" }],
    }
  );
}

export async function getSchedules(
  dentistId?: string,
): Promise<Array<ScheduleWithId>> {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth) {
    redirect("/login");
  } else if (role === "dentist" && !dentistId) {
    dentistId = userId;
  } else if (!dentistId) {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");
  return schedules
    .find<ScheduleWithId>(
      { userId: new ObjectId(dentistId) },
      {
        projection: {
          _id: { $toString: "$_id" },
          clinic: 1,
          days: 1,
          hours: 1,
        },
      },
    )
    .toArray();
}

export async function getSchedule(id: string): Promise<ScheduleWithId | null> {
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");
  return await schedules.findOne<ScheduleWithId>(
    { _id: new ObjectId(id) },
    {
      projection: {
        _id: { $toString: "$_id" },
        clinic: 1,
        days: 1,
        hours: 1,
      },
    },
  );
}

export async function getClinics(dentistId?: string) {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth) {
    redirect("/login");
  } else if (role === "dentist" && !dentistId) {
    dentistId = userId;
  } else if (!dentistId) {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const dentists = db.collection<DbDentist>("dentists");
  const results = await dentists.findOne(
    { userId: new ObjectId(dentistId) },
    { projection: { clinics: 1 } },
  );
  if (!results) {
    throw new Error("Dentist not found");
  }
  return results.clinics;
}
