"use server";

import {
  DbAppointment,
  NewAppointment,
  ReviewAppointment,
} from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { ObjectId } from "bson";
import { getSession } from "@/app/lib/dal";

export async function newAppointment(appointment: NewAppointment) {
  const { userId } = await getSession();

  const { dentistId, clinicId, date, startTime, endTime, reason, payment } =
    appointment;

  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");

  const result = await appointments.insertOne({
    dentistId: new ObjectId(dentistId),
    clinicId: new ObjectId(clinicId),
    date,
    startTime,
    endTime,
    reason,
    payment,
    userId: new ObjectId(userId),
  });

  if (result.insertedId) {
    return { message: "Appointment created successfully" };
  }

  return { message: "Failed to create appointment" };
}

export async function reviewAppointment(review: ReviewAppointment) {
  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");

  const { _id, ...data } = review;

  const result = await appointments.updateOne(
    { _id: new ObjectId(_id) },
    { $set: data },
  );

  if (result.modifiedCount) {
    return { message: "Appointment reviewed successfully" };
  }

  return { message: "Failed to review appointment" };
}

export async function cancelAppointment(_id: string) {
  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");

  const result = await appointments.deleteOne({ _id: new ObjectId(_id) });

  if (result.deletedCount) {
    return { message: "Appointment cancelled successfully" };
  }

  return { message: "Failed to cancel appointment" };
}
