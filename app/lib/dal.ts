"use server";

import { verifySession } from "@/app/lib/session";
import { redirect } from "next/navigation";
import getDb from "@/app/lib/db";
import {
  AdminProfile,
  AppointmentInfo,
  Clinic,
  DbAdmin,
  DbAppointment,
  DbClinic,
  DbDentist,
  DbMeet,
  DbPatient,
  DbSchedule,
  DbUser,
  DentistProfile,
  MeetInfo,
  PatientProfile,
  ScheduleInfo,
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
  const result = await dentists
    .aggregate<DentistProfile>([
      { $match: { userId: new ObjectId(userId) } },
      {
        $lookup: {
          from: "clinics",
          localField: "clinics",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                _id: { $toString: "$_id" },
                name: 1,
                address: 1,
                phoneNumber: 1,
              },
            },
          ],
          as: "clinics",
        },
      },
      {
        $project: {
          _id: 0,
          userId: 0,
        },
      },
    ])
    .next();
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

export async function getDentistId(): Promise<string> {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth || role !== "dentist") {
    redirect("/login");
  }
  const db = await getDb();
  const dentists = db.collection<DbDentist>("dentists");
  const result = await dentists.findOne(
    { userId: new ObjectId(userId) },
    { projection: { _id: 1 } },
  );
  if (!result) {
    throw new Error("Dentist not found");
  }
  return result._id.toString();
}

export async function getAdmin(): Promise<AdminProfile> {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth || role !== "admin") {
    redirect("/login");
  }
  const db = await getDb();
  const admins = db.collection<DbAdmin>("admins");
  const result = await admins.findOne<AdminProfile>(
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
    }
  );
}

export async function getUserCounts(): Promise<{
  patients: number;
  dentists: number;
  admins: number;
}> {
  const { isAuth, role } = await getSession();
  if (!isAuth || role !== "admin") {
    redirect("/login");
  }
  const db = await getDb();
  const users = db.collection<DbUser>("users");
  return {
    patients: await users.countDocuments({
      role: "patient",
    }),
    dentists: await users.countDocuments({
      role: "dentist",
    }),
    admins: await users.countDocuments({
      role: "admin",
    }),
  };
}

export async function getSchedules(
  dentistId?: string,
): Promise<Array<ScheduleInfo>> {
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
    .aggregate<ScheduleInfo>([
      { $match: { dentistId: new ObjectId(dentistId) } },
      {
        $lookup: {
          from: "clinics",
          localField: "clinicId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                _id: { $toString: "$_id" },
                name: 1,
                address: 1,
                phoneNumber: 1,
              },
            },
          ],
          as: "clinic",
        },
      },
      {
        $unwind: "$clinic",
      },
      {
        $project: {
          _id: { $toString: "$_id" },
          clinic: 1,
          days: 1,
          hours: 1,
        },
      },
    ])
    .toArray();
}

export async function getSchedule(id: string): Promise<ScheduleInfo | null> {
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");
  return schedules
    .aggregate<ScheduleInfo>([
      { $match: { _id: new ObjectId(id) } },
      {
        $lookup: {
          from: "clinics",
          localField: "clinicId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                _id: { $toString: "$_id" },
                name: 1,
                address: 1,
                phoneNumber: 1,
              },
            },
          ],
          as: "clinic",
        },
      },
      {
        $unwind: "$clinic",
      },
      {
        $project: {
          _id: { $toString: "$_id" },
          clinic: 1,
          days: 1,
          hours: 1,
        },
      },
    ])
    .next();
}

export async function getScheduleCounts(): Promise<{
  schedules: number;
  clinics: number;
}> {
  const { isAuth, userId, role } = await getSession();
  if (!isAuth) {
    redirect("/login");
  } else if (role !== "dentist") {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const schedules = db.collection<DbSchedule>("schedules");
  const schedulesCount = await schedules.countDocuments({
    dentistId: new ObjectId(userId),
  });
  // count distinct clinics
  const clinicIds = await schedules.distinct("clinicId", {
    dentistId: new ObjectId(userId),
  });
  return { schedules: schedulesCount, clinics: clinicIds.length };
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

  const results = await dentists
    .aggregate<{ clinics: Clinic[] }>([
      { $match: { userId: new ObjectId(dentistId) } },
      {
        $lookup: {
          from: "clinics",
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$_id"] } } },
            {
              $project: {
                _id: { $toString: "$_id" },
                name: 1,
                address: 1,
                phoneNumber: 1,
              },
            },
          ],
          as: "clinics",
        },
      },
      {
        $project: {
          clinics: 1,
        },
      },
    ])
    .next();

  if (!results) {
    throw new Error("Dentist not found");
  }

  return results.clinics;
}

export async function getClinicsCount(): Promise<number> {
  const { isAuth, role } = await getSession();
  if (!isAuth) {
    redirect("/login");
  } else if (role !== "admin") {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const clinics = db.collection<DbClinic>("clinics");
  return await clinics.countDocuments();
}

export async function getAppointments(): Promise<Array<AppointmentInfo>> {
  const { isAuth, userId, role } = await getSession();
  let matchClause = {};
  if (!isAuth) {
    redirect("/login");
  } else if (role === "patient") {
    matchClause = { userId: new ObjectId(userId) };
  } else if (role === "dentist") {
    const db = await getDb();
    const dentist = await db
      .collection("dentists")
      .findOne({ userId: new ObjectId(userId) });
    if (!dentist) {
      throw new Error("Dentist not found");
    }
    matchClause = { dentistId: dentist._id };
  } else {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");
  return appointments
    .aggregate<AppointmentInfo>([
      { $match: matchClause },
      {
        $lookup: {
          from: "clinics",
          localField: "clinicId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                name: 1,
              },
            },
          ],
          as: "clinic",
        },
      },
      {
        $unwind: "$clinic",
      },
      {
        $lookup: {
          from: "dentists",
          localField: "dentistId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                fullName: 1,
              },
            },
          ],
          as: "dentist",
        },
      },
      {
        $unwind: "$dentist",
      },
      {
        $lookup: {
          from: "patients",
          localField: "userId",
          foreignField: "userId",
          pipeline: [
            {
              $project: {
                fullName: 1,
              },
            },
          ],
          as: "patient",
        },
      },
      {
        $unwind: "$patient",
      },
      {
        $project: {
          _id: { $toString: "$_id" },
          clinic: "$clinic.name",
          dentist: "$dentist.fullName",
          patient: "$patient.fullName",
          date: 1,
          startTime: 1,
          endTime: 1,
          reason: 1,
          rating: 1,
          review: 1,
        },
      },
    ])
    .toArray();
}

export async function getAppointment(
  id: string,
): Promise<AppointmentInfo | null> {
  const { isAuth, userId, role } = await getSession();
  let matchClause = {};
  if (!isAuth) {
    redirect("/login");
  } else if (role === "patient") {
    matchClause = { _id: new ObjectId(id), userId: new ObjectId(userId) };
  } else if (role === "dentist") {
    const db = await getDb();
    const dentist = await db
      .collection("dentists")
      .findOne({ userId: new ObjectId(userId) });
    if (!dentist) {
      throw new Error("Dentist not found");
    }
    matchClause = { _id: new ObjectId(id), dentistId: dentist._id };
  } else {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");
  return appointments
    .aggregate<AppointmentInfo>([
      { $match: matchClause },
      {
        $lookup: {
          from: "clinics",
          localField: "clinicId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                name: 1,
              },
            },
          ],
          as: "clinic",
        },
      },
      {
        $unwind: "$clinic",
      },
      {
        $lookup: {
          from: "dentists",
          localField: "dentistId",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                fullName: 1,
              },
            },
          ],
          as: "dentist",
        },
      },
      {
        $unwind: "$dentist",
      },
      {
        $lookup: {
          from: "patients",
          localField: "userId",
          foreignField: "userId",
          pipeline: [
            {
              $project: {
                fullName: 1,
              },
            },
          ],
          as: "patient",
        },
      },
      {
        $unwind: "$patient",
      },
      {
        $project: {
          _id: { $toString: "$_id" },
          clinic: "$clinic.name",
          dentist: "$dentist.fullName",
          patient: "$patient.fullName",
          date: 1,
          time: 1,
          reason: 1,
          rating: 1,
          review: 1,
        },
      },
    ])
    .next();
}

export async function getAppointmentCounts(): Promise<{
  completed: number;
  ongoing: number;
  scheduled: number;
}> {
  const { isAuth, userId, role } = await getSession();
  let matchClause = {};
  if (!isAuth) {
    redirect("/login");
  } else if (role === "patient") {
    matchClause = { userId: new ObjectId(userId) };
  } else if (role === "dentist") {
    const db = await getDb();
    const dentist = await db
      .collection("dentists")
      .findOne({ userId: new ObjectId(userId) });
    if (!dentist) {
      throw new Error("Dentist not found");
    }
    matchClause = { dentistId: dentist._id };
  } else if (role === "admin") {
    matchClause = {};
  } else {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const appointments = db.collection<DbAppointment>("appointments");

  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
  );
  const today = now.toISOString().split("T")[0];
  const currentTime = now.toISOString().split("T")[1].slice(0, 5);

  const completed = await appointments.countDocuments({
    ...matchClause,
    $or: [
      { date: { $lt: today } },
      {
        date: today,
        startTime: { $lt: currentTime },
      },
    ],
  });

  const ongoing = await appointments.countDocuments({
    ...matchClause,
    date: today,
    startTime: { $lt: currentTime },
    endTime: { $gt: currentTime },
  });

  const scheduled = await appointments.countDocuments({
    ...matchClause,
    $or: [
      { date: { $gt: today } },
      {
        date: today,
        startTime: { $gt: currentTime },
      },
    ],
  });

  return { completed, ongoing, scheduled };
}

export async function getMeet(id: string): Promise<MeetInfo> {
  const { userId, role } = await getSession();
  if (role !== "patient" && role !== "dentist") {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const meets = db.collection<DbMeet>("meets");

  const meet = await meets.findOne<
    MeetInfo & {
      dentistId: ObjectId;
      patientId: ObjectId;
    }
  >(
    {
      _id: new ObjectId(id),
    },
    {
      projection: {
        _id: { $toString: "$_id" },
        dentistId: 1,
        patientId: 1,
        startTime: 1,
        endTime: 1,
        status: 1,
        notes: 1,
        prescription: 1,
        chat: 1,
      },
    },
  );

  if (!meet) {
    throw new Error("Meet not found");
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { dentistId, patientId, ...meetInfo } = meet;

  if (role === "patient" && patientId.toString() !== userId) {
    throw new Error("Unauthorized");
  }

  const dentist = await db
    .collection("dentists")
    .findOne({ userId: new ObjectId(userId) });

  if (role === "dentist" && dentistId.toString() !== dentist?._id.toString()) {
    console.log(dentist?._id.toString(), userId);
    throw new Error("Unauthorized");
  }

  return meetInfo;
}

export async function getMeetCounts(): Promise<{
  pending: number;
  ongoing: number;
  ended: number;
}> {
  const { role } = await getSession();
  if (role !== "admin") {
    throw new Error("Unauthorized");
  }
  const db = await getDb();
  const meets = db.collection<DbMeet>("meets");

  const pending = await meets.countDocuments({
    status: "pending",
  });

  const ongoing = await meets.countDocuments({
    status: "ongoing",
  });

  const ended = await meets.countDocuments({
    status: "ended",
  });

  return { pending, ongoing, ended };
}
