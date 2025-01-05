"use server";

import getDb from "@/app/lib/db";
import { DentistInfo, DbDentist } from "@/app/lib/definitions";

export async function searchDentists(query: string) {
  const db = await getDb();
  const dentists = db.collection<DbDentist>("dentists");

  const regexSearch = {
    $or: [
      { fullName: { $regex: query, $options: "i" } },
      { "clinics.name": { $regex: query, $options: "i" } },
      { "clinics.address": { $regex: query, $options: "i" } },
      { specialties: { $regex: query, $options: "i" } },
    ],
  };

  return await dentists
    .aggregate<DentistInfo>([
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
      { $match: regexSearch },
      {
        $project: {
          _id: { $toString: "$_id" },
          fullName: 1,
          clinics: 1,
          specialties: 1,
          race: 1,
        },
      },
    ])
    .limit(20)
    .toArray();
}
