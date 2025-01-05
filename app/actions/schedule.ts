"use server";

import { ObjectId } from "bson";
import getDb from "@/app/lib/db";

export async function deleteSchedule(id: string): Promise<void> {
  const db = await getDb();
  const schedules = db.collection("schedules");

  await schedules.deleteOne({ _id: new ObjectId(id) });
}
