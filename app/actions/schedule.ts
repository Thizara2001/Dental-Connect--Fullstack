"use server";

import { ObjectId } from "bson";
import getDb from "@/app/lib/db";
import {
  DbAppointment,
  DbDentist,
  DbSchedule,
  EditSchedule,
  NewSchedule,
} from "@/app/lib/definitions";
import { getSession } from "@/app/lib/dal";
import { dashboardRedirect } from "@/app/actions/redirect";

export async function newSchedule(data: NewSchedule) {
  const { isAuth, userId, role } = await getSession();

  if (!isAuth || role !== "dentist") {
    await dashboardRedirect();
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

export async function getOpenSlots(dentistId: string, clinicId: string) {
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");
  const appointments = db.collection<DbAppointment>("appointments");

  const dentist = await db
    .collection<DbDentist>("dentists")
    .findOne({ _id: new ObjectId(dentistId) });

  if (!dentist) {
    throw new Error("Dentist not found");
  }

  const userId = dentist.userId.toString();

  const matchedSchedules = await schedules
    .find({
      dentistId: new ObjectId(userId),
      clinicId: new ObjectId(clinicId),
    })
    .toArray();

  if (matchedSchedules.length === 0) {
    return [];
  }

  const today = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
  );
  const todayString = today.toISOString().split("T")[0];
  const bookedAppointments = await appointments
    .find({
      dentistId: new ObjectId(dentistId),
      date: { $gte: todayString },
    })
    .project<{ date: string; startTime: string; endTime: string }>({
      date: 1,
      startTime: 1,
      endTime: 1,
    })
    .toArray();

  let openSlots: { date: string; startTime: string; endTime: string }[] = [];
  matchedSchedules.forEach((schedule) => {
    openSlots = [
      ...openSlots,
      ...computeOpenSlots(schedule, bookedAppointments, todayString),
    ];
  });

  openSlots.sort(
    (a, b) =>
      new Date(`${a.date}T${a.startTime}`).getTime() -
      new Date(`${b.date}T${b.startTime}`).getTime(),
  );

  return openSlots.slice(-10);
}

function computeOpenSlots(
  schedule: DbSchedule,
  appointments: { date: string; startTime: string; endTime: string }[],
  todayString: string,
) {
  const openSlots: { date: string; startTime: string; endTime: string }[] = [];

  const today = new Date(todayString);

  Object.values(schedule.days).forEach((day, dayIndex) => {
    if (!day) return;
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + ((dayIndex - today.getDay() + 7) % 7));

    schedule.hours.forEach((hour: { start: string; end: string }) => {
      const dateString = startDate.toISOString().split("T")[0];
      const startTime = hour.start;
      const endTime = hour.end;

      const isAvailable = !appointments.some((a) => {
        const aptStart = `${a.date} ${a.startTime}`;
        const aptEnd = `${a.date} ${a.endTime}`;
        const slotStart = `${dateString} ${startTime}`;
        const slotEnd = `${dateString} ${endTime}`;

        return (
          (slotStart >= aptStart && slotStart < aptEnd) ||
          (slotEnd > aptStart && slotEnd <= aptEnd) ||
          (slotStart <= aptStart && slotEnd >= aptEnd)
        );
      });

      if (isAvailable) {
        openSlots.push({ date: dateString, startTime, endTime });
      }
    });
  });

  return openSlots;
}
