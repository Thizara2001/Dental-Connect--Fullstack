import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { SessionPayload } from "@/app/lib/definitions";
import Config from "@/app/lib/config";
import { cache } from "react";

const encodedKey = new TextEncoder().encode(Config.JWT_SECRET);

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(encodedKey);
}

export async function decrypt(session: string | undefined = "") {
  const { payload } = await jwtVerify(session, encodedKey, {
    algorithms: ["HS256"],
  });
  return payload as SessionPayload;
}

export async function createSession(userId: string, role: string) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const session = await encrypt({ userId, role });
  const cookieStore = await cookies();

  cookieStore.set("session", session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });
}

export const verifySession = cache(
  async (): Promise<{ isAuth: boolean; userId?: string; role?: string }> => {
    const cookie = (await cookies()).get("session")?.value;

    if (!cookie) {
      return { isAuth: false };
    }

    const session = await decrypt(cookie);

    if (!session?.userId) {
      return { isAuth: false };
    }

    return { isAuth: true, userId: session.userId, role: session.role };
  },
);

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
