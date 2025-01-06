import bcrypt from "bcrypt";
import Config from "@/app/lib/config";
import { MeetTokenPayload } from "@/app/lib/definitions";
import { jwtVerify, SignJWT } from "jose";

const encodeRoomKey = new TextEncoder().encode(Config.MEET_SECRET);

export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string) {
  return await bcrypt.compare(password, hash);
}

export async function createMeetToken(payload: {
  meetId: string;
  userId?: string;
  role: string;
}) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .sign(encodeRoomKey);
}

export async function verifyMeetToken(session: string | undefined = "") {
  const { payload } = await jwtVerify(session, encodeRoomKey, {
    algorithms: ["HS256"],
  });
  return payload as MeetTokenPayload;
}
