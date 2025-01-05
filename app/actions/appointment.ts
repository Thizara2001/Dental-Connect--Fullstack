"use server";

import { Appointment } from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { verifySession } from "@/app/lib/session";
import { redirect } from "next/navigation";
import { ObjectId } from "bson";

export async function newAppointment(appointment: Appointment) {
  const { isAuth, userId } = await verifySession();

  if (!isAuth) {
    redirect("/login");
  }

  const { dentistId, clinic, date, time, reason, payment } = appointment;

  const db = await getDb();
  const appointments = db.collection("appointments");

  const result = await appointments.insertOne({
    dentistId: new ObjectId(dentistId),
    clinic,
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
