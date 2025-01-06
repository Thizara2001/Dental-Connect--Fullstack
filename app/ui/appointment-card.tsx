"use client";

import { AppointmentInfo } from "@/app/lib/definitions";
import { Button } from "@/app/components/Button";
import { gotoMeet } from "@/app/actions/meet";
import { useState } from "react";

export default function AppointmentCard({
  appointment,
  role,
  noActions,
}: {
  appointment: AppointmentInfo;
  role: "dentist" | "patient";
  noActions?: boolean;
}) {
  const [error, setError] = useState<Error | null>(null);
  return (
    <div
      key={appointment._id}
      className="p-4 rounded-lg border border-gray-300 shadow-md bg-foreground"
    >
      {role === "patient" && (
        <p className="font-semibold text-background">
          <span className="text-gray-500">Dentist: </span>
          {appointment.dentist}
        </p>
      )}
      {role === "dentist" && (
        <p className="font-semibold text-background">
          <span className="text-gray-500">Patient: </span>
          {appointment.patient}
        </p>
      )}
      <p className="font-semibold text-background">
        <span className="text-gray-500">Clinic: </span>
        {appointment.clinic}
      </p>
      <p className="font-semibold text-background">
        <span className="text-gray-500">Date: </span>
        {appointment.date}
      </p>
      <p className="font-semibold text-background">
        <span className="text-gray-500">Time: </span>
        {appointment.time}
      </p>
      <p className="font-semibold text-background">
        <span className="text-gray-500">Reason: </span>
        {appointment.reason}
      </p>
      {!noActions && (
        <div
          className={
            "flex flex-wrap gap-2 items-center mt-2 pt-2 border-t border-solid border-gray-500/50"
          }
        >
          <Button
            purpose="primary"
            onClick={async () => {
              try {
                await gotoMeet({
                  appointmentId: appointment._id,
                });
              } catch (e) {
                setError(e as Error);
              }
            }}
          >
            Goto Meet
          </Button>
          {error && <p className="text-red-500">{error.message}</p>}
        </div>
      )}
    </div>
  );
}
