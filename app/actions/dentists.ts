"use server";

import getDb from "@/app/lib/db";
import { BriefDentist, DbDentist } from "@/app/lib/definitions";

export async function searchDentists(query: string) {
  const db = await getDb();
  const dentists = db.collection<DbDentist>("dentists");

  const regexSearch = {
    $or: [
      { fullName: { $regex: query, $options: "i" } },
      { "clinics.name": { $regex: query, $options: "i" } },
      { "clinics.address.line1": { $regex: query, $options: "i" } },
      { "clinics.address.city": { $regex: query, $options: "i" } },
      { "specialties.speciality": { $regex: query, $options: "i" } },
    ],
  };

  return await dentists
    .find<BriefDentist>(regexSearch, {
      projection: {
        _id: { $toString: "$_id" },
        fullName: 1,
        clinics: 1,
        specialties: 1,
        race: 1,
      },
    })
    .limit(20)
    .toArray();
}
