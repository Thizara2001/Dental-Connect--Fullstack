import { useAppointmentContext } from "@/app/contexts/Appointment";
import { FormSelect } from "@/app/components/form";
import React from "react";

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
  const { dentist, setClinic } = useAppointmentContext();

  return (
    <FormSelect
      id={id}
      label={"Clinic"}
      name={name}
      {...props}
      options={
        dentist?.clinics.map((clinic) => ({
          value: clinic.name,
          display: clinic.name,
        })) || []
      }
      onInput={(e) =>
        setClinic(
          dentist?.clinics.find(
            (clinic) => clinic.name === e.currentTarget.value,
          ) || null,
        )
      }
      register={register}
      disabled={!dentist}
    />
  );
}
