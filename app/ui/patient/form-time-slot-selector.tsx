import React, { useEffect } from "react";
import { useAppointmentContext } from "@/app/contexts/Appointment";
import { FormSelect } from "@/app/components/form";

type FormTimeSlotSelectorProps = {
  dateId: string;
  dateName: string;
  startTimeId: string;
  startTimeName: string;
  endTimeId: string;
  endTimeName: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setValue: any;
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export default function FormTimeSlotSelector({
  dateId,
  dateName,
  startTimeId,
  startTimeName,
  endTimeId,
  endTimeName,
  register,
  setValue,
  ...props
}: FormTimeSlotSelectorProps) {
  const { dentist, clinic, timeSlot, setTimeSlot, openSlots } =
    useAppointmentContext();
  useEffect(() => {
    setValue(dateName, timeSlot?.date || "");
    setValue(startTimeName, timeSlot?.startTime || "");
    setValue(endTimeName, timeSlot?.endTime || "");
  }, [dateName, endTimeName, setValue, startTimeName, timeSlot]);
  return (
    <>
      <FormSelect
        id={"timeSlot"}
        label={"Time Slot"}
        name={"timeSlot"}
        {...props}
        options={
          openSlots.length
            ? [
                { value: "", display: "" },
                ...openSlots.map((slot, i) => ({
                  value: i.toString(),
                  display: `[${slot.date}] ${slot.startTime} - ${slot.endTime}`,
                })),
              ]
            : []
        }
        onInput={(e) => {
          const index = parseInt(e.currentTarget.value);
          setTimeSlot(openSlots[index]);
        }}
        disabled={!dentist || !clinic}
      />
      <input
        type="hidden"
        id={dateId}
        name={dateName}
        {...register(dateName)}
      />
      <input
        type="hidden"
        id={startTimeId}
        name={startTimeName}
        {...register(startTimeName)}
      />
      <input
        type="hidden"
        id={endTimeId}
        name={endTimeName}
        {...register(endTimeName)}
      />
    </>
  );
}
