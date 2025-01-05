"use server";

import { DbAppointment, NewAppointment } from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { ObjectId } from "bson";
import { getSession } from "@/app/lib/dal";

export async function newAppointment(appointment: NewAppointment) {
  const { userId } = await getSession();

  const { dentistId, clinicId, date, time, reason, payment } = appointment;

  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");

  const result = await appointments.insertOne({
    dentistId: new ObjectId(dentistId),
    clinicId: new ObjectId(clinicId),
    date,
    time,
    reason,
    payment,
    userId: new ObjectId(userId),
  });

  if (result.insertedId) {
    return { message: "Appointment created successfully" };
  }

  return { message: "Failed to create appointment" };
}
