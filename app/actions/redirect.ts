"use server";

import { redirect } from "next/navigation";
import { getSession } from "@/app/lib/dal";

export async function profileRedirect() {
  const { role } = await getSession();

  if (role === "admin") {
    redirect("/admin/profile");
  } else if (role === "dentist") {
    redirect("/dentist/profile");
  } else if (role === "patient") {
    redirect("/patient/profile");
  } else {
    return {
      errors: {
        role: ["Invalid role"],
      },
    };
  }
}
