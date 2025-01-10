"use client";

import { AppointmentInfo } from "@/app/lib/definitions";
import { Button } from "@/app/components/Button";
import { gotoMeet } from "@/app/actions/meet";
import { useState } from "react";
import { cancelAppointment } from "@/app/actions/appointment";
import Icon from "@/app/components/Icon";

function toLocalISOString(date: Date) {
  const pad = (n: number) => n.toString().padStart(2, "0");

  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  const milliseconds = date.getMilliseconds().toString().padStart(3, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}`;
}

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

  const isDentist = role === "dentist";
  const isPatient = role === "patient";

  const isFutureAppointment =
    `${appointment.date}T${appointment.startTime}` >
    toLocalISOString(
      new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
      ),
    );
  const isPastAppointment =
    `${appointment.date}T${appointment.endTime}` <
    toLocalISOString(
      new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
      ),
    );
  const appointmentNow = !isFutureAppointment && !isPastAppointment;

  console.log(`const isFutureAppointment =
    \`${appointment.date}T${appointment.startTime}\` > ${toLocalISOString(new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" })))};\n
  const isPastAppointment =
    \`${appointment.date}T${appointment.endTime}\` < ${toLocalISOString(new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" })))};`);

  const isReviewed = appointment.rating || appointment.review;

  const isActionsVisible =
    !noActions && (isPatient || (isDentist && appointmentNow) || isReviewed);

  return (
    <div
      key={appointment._id}
      className="p-6 rounded-lg border border-gray-200 shadow-lg bg-white hover:shadow-xl transition-shadow"
    >
      {role === "patient" && (
        <p className="font-semibold text-gray-700 flex items-center">
          <Icon icon={["fas", "user-md"]} className="mr-2 text-blue-500" />
          <span className="text-gray-500">Dentist:</span> {appointment.dentist}
        </p>
      )}
      {role === "dentist" && (
        <p className="font-semibold text-gray-700 flex items-center">
          <Icon icon={["fas", "user"]} className="mr-2 text-green-500" />
          <span className="text-gray-500">Patient:</span> {appointment.patient}
        </p>
      )}
      <p className="font-semibold text-gray-700 flex items-center mt-2">
        <Icon
          icon={["fas", "clinic-medical"]}
          className="mr-2 text-indigo-500"
        />
        <span className="text-gray-500">Clinic:</span> {appointment.clinic}
      </p>
      <p className="font-semibold text-gray-700 flex items-center mt-2">
        <Icon icon={["fas", "calendar-alt"]} className="mr-2 text-purple-500" />
        <span className="text-gray-500">Date:</span> {appointment.date}
      </p>
      <p className="font-semibold text-gray-700 flex items-center mt-2">
        <Icon
          icon={["fas", "hourglass-start"]}
          className="mr-2 text-yellow-500"
        />
        <span className="text-gray-500">Start Time:</span>{" "}
        {appointment.startTime}
      </p>
      <p className="font-semibold text-gray-700 flex items-center mt-2">
        <Icon
          icon={["fas", "hourglass-end"]}
          className="mr-2 text-yellow-500"
        />
        <span className="text-gray-500">End Time:</span> {appointment.endTime}
      </p>
      <p className="font-semibold text-gray-700 flex items-start mt-2">
        <span className={"inline-flex items-center"}>
          <Icon icon={["fas", "info-circle"]} className="mr-2 text-red-500" />
          <span className="text-gray-500">Reason:</span>
        </span>{" "}
        {appointment.reason || "N/A"}
      </p>
      {isActionsVisible && (
        <div className="flex flex-wrap gap-4 items-center mt-4 border-t pt-4 border-gray-300">
          {appointmentNow && (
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
              <Icon icon={["fas", "video"]} className="mr-2" />
              Goto Meet
            </Button>
          )}
          {role === "patient" && isFutureAppointment && (
            <Button
              purpose="danger"
              onClick={async () => {
                try {
                  await cancelAppointment(appointment._id);
                  window.location.reload();
                } catch (e) {
                  setError(e as Error);
                }
              }}
            >
              <Icon icon={["fas", "times"]} className="mr-2" />
              Cancel
            </Button>
          )}
          {((role === "patient" && isPastAppointment) ||
            (role === "dentist" && isReviewed)) && (
            <Button
              purpose={isReviewed ? "primary" : "success"}
              onClick={async () => {
                window.location.href = `/patient/appointments/review/${appointment._id}`;
              }}
            >
              <Icon icon={["fas", "star"]} className="mr-2" />
              {isReviewed ? "View Review" : "Add Review"}
            </Button>
          )}
          {error && <p className="text-red-500">{error.message}</p>}
        </div>
      )}
    </div>
  );
}
