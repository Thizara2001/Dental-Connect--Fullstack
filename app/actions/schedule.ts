"use server";

import { ObjectId } from "bson";
import getDb from "@/app/lib/db";
import { ScheduleWithId } from "@/app/lib/definitions";

export async function editSchedule(data: ScheduleWithId) {
  const db = await getDb();
  const schedules = db.collection("schedules");

  const { _id, ...update } = data;

  const results = await schedules.updateOne(
    { _id: new ObjectId(_id) },
    { $set: update },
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
  const schedules = db.collection("schedules");

  await schedules.deleteOne({ _id: new ObjectId(id) });
}
