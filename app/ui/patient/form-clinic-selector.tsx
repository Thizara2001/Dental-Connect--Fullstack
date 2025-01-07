import { useAppointmentContext } from "@/app/contexts/Appointment";
import { FormSelect } from "@/app/components/form";
import React from "react";
import { getOpenSlots } from "@/app/actions/schedule";

type FormClinicSelectorProps = {
  id: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export default function FormClinicSelector({
  id,
  name,
  register,
  ...props
}: FormClinicSelectorProps) {
  const { dentist, setClinic, setOpenSlots, setTimeSlot } =
    useAppointmentContext();

  return (
    <FormSelect
      id={id}
      label={"Clinic"}
      name={name}
      {...props}
      options={
        dentist?.clinics
          ? [
              { value: "", display: "" },
              ...dentist?.clinics.map((clinic) => ({
                value: clinic._id,
                display: clinic.name,
              })),
            ]
          : []
      }
      onInput={async (e) => {
        const clinicId = e.currentTarget.value;
        setClinic(
          dentist?.clinics.find((clinic) => clinic._id === clinicId) || null,
        );
        let openSlots: { date: string; startTime: string; endTime: string }[];
        if (!dentist || !clinicId) {
          openSlots = [];
        } else {
          openSlots = await getOpenSlots(dentist._id, clinicId);
        }
        setOpenSlots(openSlots);
        setTimeSlot(null);
        console.log(openSlots);
      }}
      register={register}
      disabled={!dentist}
    />
  );
}
