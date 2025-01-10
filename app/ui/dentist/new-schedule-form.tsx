"use client";

import { Clinic, NewSchedule, NewScheduleSchema } from "@/app/lib/definitions";
import {
  FormCheckbox,
  FormField,
  FormFieldArray,
  FormInput,
  FormSelect,
  FormText,
} from "@/app/components/form";
import React, { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/app/components/Button";
import { newSchedule } from "@/app/actions/schedule";
import Icon from "@/app/components/Icon";

export default function NewScheduleForm({ clinics }: { clinics: Clinic[] }) {
  const [message, setMessage] = useState<string>();

  const defaultValues: NewSchedule = {
    clinicId: "",
    days: {
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false,
      sunday: false,
    },
    hours: [{ start: "", end: "" }],
  };

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(NewScheduleSchema),
    defaultValues,
  });

  const {
    fields: hoursFields,
    append: hoursAppend,
    remove: hoursRemove,
  } = useFieldArray({
    control,
    name: "hours",
  });

  async function onSubmit(data: NewSchedule) {
    const result = await newSchedule(data);
    setMessage(result.message);
    window.location.replace("/dentist/schedules");
  }

  function onReset() {
    reset();
    setMessage(undefined);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={"flex flex-row flex-wrap gap-4 p-4"}
    >
      {message && (
        <div className={"w-full"}>
          <FormText status={"success"}>{message}</FormText>
        </div>
      )}

      <div className={"flex-1 min-w-full sm:max-w-80"}>
        <FormFieldArray
          legend={
            <>
              <Icon icon={["fas", "clinic-medical"]} className={"w-6"} />
              Clinic
            </>
          }
        >
          <FormSelect
            id={"clinicId"}
            label={"Name"}
            name={"clinicId"}
            options={clinics.map((clinic) => ({
              value: clinic._id,
              display: clinic.name,
            }))}
            register={register}
          />
        </FormFieldArray>
        {errors.clinicId && (
          <FormText status={"error"}>{errors.clinicId.message}</FormText>
        )}
      </div>

      <div className={"flex-1 min-w-full sm:max-w-80"}>
        <FormFieldArray
          legend={
            <>
              <Icon icon={["fas", "calendar-alt"]} className={"w-6"} />
              Days
            </>
          }
        >
          <FormCheckbox
            id={"monday"}
            label={"Monday"}
            name={"days.monday"}
            register={register}
          />
          <FormCheckbox
            id={"tuesday"}
            label={"Tuesday"}
            name={"days.tuesday"}
            register={register}
          />
          <FormCheckbox
            id={"wednesday"}
            label={"Wednesday"}
            name={"days.wednesday"}
            register={register}
          />
          <FormCheckbox
            id={"thursday"}
            label={"Thursday"}
            name={"days.thursday"}
            register={register}
          />
          <FormCheckbox
            id={"friday"}
            label={"Friday"}
            name={"days.friday"}
            register={register}
          />
          <FormCheckbox
            id={"saturday"}
            label={"Saturday"}
            name={"days.saturday"}
            register={register}
          />
          <FormCheckbox
            id={"sunday"}
            label={"Sunday"}
            name={"days.sunday"}
            register={register}
          />
        </FormFieldArray>
        {errors.days && (
          <FormText status={"error"}>{errors.days.message}</FormText>
        )}
      </div>

      <div className={"flex-1 min-w-full sm:max-w-80"}>
        <FormFieldArray
          legend={
            <>
              <Icon icon={["fas", "clock"]} className={"w-6"} />
              Hours
            </>
          }
          add={(e) => {
            e.preventDefault();
            hoursAppend({ start: "", end: "" });
          }}
        >
          {hoursFields.map((field, index) => (
            <FormField key={field.id} remove={() => hoursRemove(index)}>
              <FormInput
                type={"time"}
                id={`hours[${index}].start`}
                placeholder={"Start"}
                name={`hours[${index}].start`}
                register={register}
              />
              <FormInput
                type={"time"}
                id={`hours[${index}].end`}
                placeholder={"End"}
                name={`hours[${index}].end`}
                register={register}
              />
            </FormField>
          ))}
        </FormFieldArray>
        {errors.hours && (
          <FormText status={"error"}>{errors.hours.message}</FormText>
        )}
        {(errors.hours && console.log(errors.hours)) || ""}
      </div>

      <Button
        purpose={"success"}
        type="submit"
        disabled={!isDirty || isSubmitting}
      >
        Create
      </Button>

      <Button
        purpose={"danger"}
        type={"button"}
        onClick={onReset}
        disabled={!isDirty || isSubmitting}
      >
        Reset
      </Button>
    </form>
  );
}
