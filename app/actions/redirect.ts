"use server";

import { redirect } from "next/navigation";
import { getSession } from "@/app/lib/dal";

export async function dashboardRedirect() {
  const { role } = await getSession();

  if (role === "admin") {
    redirect("/admin");
  } else if (role === "dentist") {
    redirect("/dentist");
  } else if (role === "patient") {
    redirect("/patient");
  } else {
    return {
      errors: {
        role: ["Invalid role"],
      },
    };
  }
}
