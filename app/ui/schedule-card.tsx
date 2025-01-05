"use client";

import { ScheduleWithId } from "@/app/lib/definitions";
import { Button } from "@/app/components/Button";
import { deleteSchedule } from "@/app/actions/schedule";

export default function ScheduleCard({
  schedule,
}: {
  schedule: ScheduleWithId;
}) {
  return (
    <div
      key={schedule._id}
      className={
        "p-4 w-full sm:max-w-max rounded-lg outline outline-1 outline-gray-500/50"
      }
    >
      <p className={"text-l font-semibold"}>{schedule.clinic}</p>
      <div
        className={
          "flex flex-wrap gap-2 mt-2 pt-2 border-t border-solid border-gray-500/50"
        }
      >
        {Object.entries(schedule.days)
          .filter(([, available]) => available)
          .map(([day]) => (
            <p key={day} className={"p-1 bg-blue-950 text-white rounded-md"}>
              {day}
            </p>
          ))}
      </div>
      <div
        className={
          "flex flex-wrap gap-2 mt-2 pt-2 border-t border-solid border-gray-500/50"
        }
      >
        {schedule.hours.map((hour) => (
          <p
            key={hour.start}
            className={"p-1 bg-foreground text-background rounded-md"}
          >
            {`${hour.start} - ${hour.end}`}
          </p>
        ))}
      </div>
      <div
        className={
          "flex flex-wrap gap-2 mt-2 pt-2 border-t border-solid border-gray-500/50"
        }
      >
        <Button
          purpose={"primary"}
          onClick={() =>
            window.location.assign(`/dentist/schedules/${schedule._id}`)
          }
        >
          Edit
        </Button>
        <Button
          purpose={"danger"}
          onClick={async () => {
            await deleteSchedule(schedule._id);
            window.location.reload();
          }}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
