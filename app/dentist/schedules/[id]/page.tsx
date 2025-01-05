import { getClinics, getSchedule } from "@/app/lib/dal";
import EditScheduleForm from "@/app/ui/dentist/edit-schedule-form";
import Link from "next/link";

export default async function EditSchedulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const clinics = await getClinics();
  const schedule = await getSchedule(id);
  if (!schedule) {
    return (
      <div
        className={
          "flex flex-col items-center justify-center fixed top-0 left-0 w-lvw h-lvh -z-10 select-none"
        }
      >
        <p className={"text-gray-500/80"}>Schedule Not Found</p>
        <Link
          href={"/dentist/schedules/new"}
          className={"text-green-500 hover:text-green-600 hover:underline"}
        >
          Create a new schedule
        </Link>
      </div>
    );
  }
  return (
    <div className={"flex flex-col gap-4"}>
      <div
        className={
          "flex flex-row flex-wrap gap-4 items-center mx-4 mt-16 mb-10"
        }
      >
        <h1 className={"flex-1 text-4xl"}>Edit Schedule</h1>
      </div>
      <EditScheduleForm
        schedule={{ clinicId: schedule.clinic._id, ...schedule }}
        clinics={clinics}
      />
    </div>
  );
}
