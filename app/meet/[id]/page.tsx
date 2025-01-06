import { getMeet, getSession } from "@/app/lib/dal";
import Meet from "@/app/ui/meet";
import { createMeetToken } from "@/app/lib/crypto";

export default async function MeetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId, role } = await getSession();
  if (role !== "patient" && role !== "dentist") {
    throw new Error("Unauthorized");
  }
  const meet = await getMeet(id);
  const meetToken = await createMeetToken({ meetId: id, userId, role });
  return (
    <div className={"flex flex-col gap-4"}>
      <div
        className={
          "flex flex-row flex-wrap gap-4 items-center mx-4 mt-16 mb-10"
        }
      >
        <h1 className={"flex-1 text-4xl"}>Meet</h1>
      </div>
      <Meet meet={meet} role={role} meetToken={meetToken} />
    </div>
  );
}
