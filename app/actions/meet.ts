"use server";

import { DbAppointment, DbMeet, GotoMeet } from "@/app/lib/definitions";
import getDb from "@/app/lib/db";
import { getSession } from "@/app/lib/dal";
import { ObjectId } from "bson";
import { redirect } from "next/navigation";

export async function gotoMeet(data: GotoMeet) {
  const { userId, role } = await getSession();
  if (role !== "patient" && role !== "dentist") {
    throw new Error("Unauthorized");
  }

  const { appointmentId } = data;
  const db = await getDb();

  const appointments = db.collection<DbAppointment>("appointments");
  const appointment = await appointments
    .aggregate<
      DbAppointment & {
        meets: DbMeet & { _id: ObjectId }[];
      }
    >([
      {
        $match: {
          _id: new ObjectId(appointmentId),
        },
      },
      {
        $lookup: {
          from: "meets",
          localField: "_id",
          foreignField: "appointmentId",
          as: "meets",
        },
      },
      {
        $project: {
          userId: 1,
          dentistId: 1,
          meets: {
            $filter: {
              input: "$meets",
              as: "meet",
              cond: { $eq: ["$$meet.status", "ongoing"] },
            },
          },
        },
      },
    ])
    .next();

  if (!appointment) {
    throw new Error("Appointment not found");
  } else if (role === "patient") {
    if (appointment.userId.toString() !== userId) {
      throw new Error("Unauthorized");
    }
  } else {
    const dentist = await db
      .collection("dentists")
      .findOne({ userId: new ObjectId(userId) });
    if (!dentist) {
      throw new Error("Dentist not found");
    }
    if (appointment.dentistId.toString() !== dentist._id.toString()) {
      throw new Error("Unauthorized");
    }
  }

  if (appointment.meets.length > 0) {
    redirect(`/meet/${appointment.meets[0]._id}`);
  } else if (role === "dentist") {
    const meet = await db.collection<DbMeet>("meets").insertOne({
      patientId: appointment.userId,
      dentistId: appointment.dentistId,
      startTime: new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
      ).valueOf(),
      appointmentId: new ObjectId(appointmentId),
      status: "ongoing",
    });
    if (!meet.insertedId) {
      throw new Error("Failed to create meet");
    }
    redirect(`/meet/${meet.insertedId}`);
  } else {
    throw new Error("No ongoing meets. Try again later");
  }
}

export async function endMeet(data: { meetId: string }) {
  const { userId, role } = await getSession();
  if (role !== "patient" && role !== "dentist") {
    throw new Error("Unauthorized");
  }

  const db = await getDb();
  const meets = db.collection<DbMeet>("meets");
  const meet = await meets.findOne({ _id: new ObjectId(data.meetId) });
  if (!meet) {
    throw new Error("Meet not found");
  }

  if (role === "patient") {
    if (meet.patientId.toString() !== userId) {
      throw new Error("Unauthorized");
    }
  } else {
    const dentist = await db
      .collection("dentists")
      .findOne({ userId: new ObjectId(userId) });
    if (!dentist) {
      throw new Error("Dentist not found");
    }
    if (meet.dentistId.toString() !== dentist._id.toString()) {
      throw new Error("Unauthorized");
    }
  }

  await meets.updateOne(
    { _id: new ObjectId(data.meetId) },
    {
      $set: {
        endTime: new Date(
          new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
        ).valueOf(),
        status: "ended",
      },
    },
  );
}
