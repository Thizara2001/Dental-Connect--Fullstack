"use server";

import { verifySession } from "@/app/lib/session";
import { redirect } from "next/navigation";

export async function profileRedirect() {
  const { isAuth, role } = await verifySession();

  if (!isAuth) {
    redirect("/login");
  }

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