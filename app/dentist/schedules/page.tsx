import { getSchedules } from "@/app/lib/dal";
import Link from "next/link";
import ScheduleCard from "@/app/ui/schedule-card";

export default async function SchedulesPage() {
  const schedules = await getSchedules();

  return (
    <div className={"flex flex-col gap-4"}>
      <div
        className={
          "flex flex-row flex-wrap gap-4 items-center mx-4 mt-16 mb-10"
        }
      >
        <h1 className={"flex-1 text-4xl"}>Schedules</h1>
        <Link
          href={"/dentist/schedules/new"}
          className={
            "text-xl text-green-500 hover:text-green-600 hover:underline"
          }
        >
          Add
        </Link>
      </div>
      <div className={"flex flex-row flex-wrap gap-4 p-4"}>
        {schedules.length !== 0 ? (
          schedules.map((schedule) => (
            <div
              key={schedule._id}
              className={"w-full sm:flex-1 sm:min-w-80 sm:max-w-[30rem]"}
            >
              <ScheduleCard schedule={schedule} />
            </div>
          ))
        ) : (
          <p>No schedules found</p>
        )}
      </div>
    </div>
  );
}
