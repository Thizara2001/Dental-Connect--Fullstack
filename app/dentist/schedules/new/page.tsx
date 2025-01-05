import { getClinics } from "@/app/lib/dal";
import NewScheduleForm from "@/app/ui/dentist/new-schedule-form";

export default async function NewSchedulePage() {
  const clinics = await getClinics();
  return (
    <div className={"flex flex-col gap-4"}>
      <div
        className={
          "flex flex-row flex-wrap gap-4 items-center mx-4 mt-16 mb-10"
        }
      >
        <h1 className={"flex-1 text-4xl"}>New Schedule</h1>
      </div>
      <NewScheduleForm clinics={clinics.map((clinic) => clinic.name)} />
    </div>
  );
}
