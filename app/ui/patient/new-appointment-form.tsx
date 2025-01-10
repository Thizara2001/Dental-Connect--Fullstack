"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NewAppointment, NewAppointmentSchema } from "@/app/lib/definitions";
import {
  FormCheckbox,
  FormFieldArray,
  FormText,
  FormTextArea,
} from "@/app/components/form";
import { Button } from "@/app/components/Button";
import { newAppointment } from "@/app/actions/appointment";
import { FormDentistSelector } from "@/app/ui/patient/form-dentist-selector";
import {
  AppointmentProvider,
  useAppointmentContext,
} from "@/app/contexts/Appointment";
import FormClinicSelector from "@/app/ui/patient/form-clinic-selector";
import FormTimeSlotSelector from "@/app/ui/patient/form-time-slot-selector";

export default function NewAppointmentForm() {
  const [message, setMessage] = useState<string>();

  const defaultValues: NewAppointment = {
    dentistId: "",
    clinicId: "",
    date: "",
    startTime: "",
    endTime: "",
    reason: "",
    payment: {
      cash: false,
      card: false,
      insurance: false,
    },
  };

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(NewAppointmentSchema),
    defaultValues,
  });

  async function onSubmit(formData: NewAppointment) {
    const result = await newAppointment(formData);
    setMessage(result.message);
    window.location.replace("/patient/appointments");
  }

  return (
    <AppointmentProvider>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={"flex flex-row flex-wrap gap-4 p-4"}
      >
        {message && <FormText status={"success"}>{message}</FormText>}

        <FormFieldArray>
          <div className={"flex flex-col gap-2 flex-1"}>
            <FormDentistSelector
              id={"dentistId"}
              name={"dentistId"}
              register={register}
              reset={() => reset(defaultValues)}
            />
            {errors.dentistId && (
              <FormText status={"error"}>{errors.dentistId.message}</FormText>
            )}
          </div>
        </FormFieldArray>

        <FormFieldArray>
          <div className={"flex flex-col gap-2 flex-1"}>
            <FormClinicSelector
              id={"clinicId"}
              name={"clinicId"}
              register={register}
            />
            {errors.clinicId && (
              <FormText status={"error"}>{errors.clinicId.message}</FormText>
            )}
          </div>
        </FormFieldArray>

        <FormFieldArray>
          <div className={"flex flex-col gap-2 flex-1"}>
            <FormTimeSlotSelector
              dateId={"date"}
              dateName={"date"}
              startTimeId={"startTime"}
              startTimeName={"startTime"}
              endTimeId={"endTime"}
              endTimeName={"endTime"}
              register={register}
              setValue={setValue}
            />
            {errors.date && (
              <FormText status={"error"}>{errors.date.message}</FormText>
            )}
            {errors.startTime && (
              <FormText status={"error"}>{errors.startTime.message}</FormText>
            )}
            {errors.endTime && (
              <FormText status={"error"}>{errors.endTime.message}</FormText>
            )}
          </div>
        </FormFieldArray>

        <FormFieldArray>
          <div className={"flex flex-col gap-2 flex-1"}>
            <FormTextArea
              id={"reason"}
              label={"Reason"}
              name={"reason"}
              register={register}
            />
            {errors.reason && (
              <FormText status={"error"}>{errors.reason.message}</FormText>
            )}
          </div>
        </FormFieldArray>

        <FormFieldArray legend={"Payment method"}>
          <div className={"flex flex-row gap-2 w-full"}>
            <FormCheckbox
              id={"cash"}
              label={"Cash"}
              name={"payment.cash"}
              type={"checkbox"}
              register={register}
            />
            <FormCheckbox
              id={"card"}
              label={"Card"}
              name={"payment.card"}
              type={"checkbox"}
              register={register}
            />
            <FormCheckbox
              id={"insurance"}
              label={"Insurance"}
              name={"payment.insurance"}
              type={"checkbox"}
              register={register}
            />
          </div>
          {errors.payment?.root && (
            <FormText status={"error"}>{errors.payment.root.message}</FormText>
          )}
        </FormFieldArray>

        <Button
          purpose={"success"}
          type="submit"
          disabled={isSubmitting || !isDirty}
        >
          Create
        </Button>

        <ResetButton reset={reset} />
      </form>
    </AppointmentProvider>
  );
}

function ResetButton({
  reset,
  ...props
}: { reset: () => void } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { resetAll: resetAll } = useAppointmentContext();

  function onReset() {
    reset();
    resetAll();
  }

  return (
    <Button purpose={"danger"} type="button" {...props} onClick={onReset}>
      Reset
    </Button>
  );
}
