"use server";

import { ObjectId } from "bson";
import getDb from "@/app/lib/db";
import { DbSchedule, EditSchedule, NewSchedule } from "@/app/lib/definitions";
import { getSession } from "@/app/lib/dal";
import { profileRedirect } from "@/app/actions/redirect";

export async function newSchedule(data: NewSchedule) {
  const { isAuth, userId, role } = await getSession();

  if (!isAuth || role !== "dentist") {
    await profileRedirect();
  }
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");

  const results = await schedules.insertOne({
    ...data,
    dentistId: new ObjectId(userId),
    clinicId: new ObjectId(data.clinicId),
  });

  if (!results.insertedId) {
    return {
      message: "Failed to create schedule",
    };
  }
  return {
    message: "Schedule created",
  };
}

export async function editSchedule(data: EditSchedule) {
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");

  const { _id, clinicId, ...update } = data;

  const results = await schedules.updateOne(
    { _id: new ObjectId(_id) },
    { $set: { ...update, clinicId: new ObjectId(clinicId) } },
  );

  if (results.modifiedCount !== 1) {
    return {
      message: "Failed to update schedule",
    };
  }
  return {
    message: "Schedule updated",
  };
}

export async function deleteSchedule(id: string): Promise<void> {
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");

  await schedules.deleteOne({ _id: new ObjectId(id) });
}
