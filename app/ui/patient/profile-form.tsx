"use client";

import React, { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PatientProfile,
  UpdatePatientProfileSchema,
} from "@/app/lib/definitions";
import { updatePatientProfile } from "@/app/actions/profile";
import {
  FormField,
  FormFieldArray,
  FormInput,
  FormText,
} from "@/app/components/form";
import { Button } from "@/app/components/Button";

export default function ProfileForm({ patient }: { patient: PatientProfile }) {
  const [message, setMessage] = useState<string>();
  const messageRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(UpdatePatientProfileSchema),
    defaultValues: patient,
  });

  const {
    fields: phoneFields,
    append: addPhone,
    remove: removePhone,
  } = useFieldArray({ control, name: "phoneNumbers" });
  const {
    fields: conditionFields,
    append: addCondition,
    remove: removeCondition,
  } = useFieldArray({
    control,
    name: "medicalConditions",
  });
  const {
    fields: insuranceFields,
    append: addInsurance,
    remove: removeInsurance,
  } = useFieldArray({
    control,
    name: "insurances",
  });

  async function onSubmit(formData: PatientProfile) {
    const result = await updatePatientProfile(formData);
    setMessage(result.message);
    reset(formData);
    messageRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function onReset() {
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={"flex flex-row flex-wrap gap-4 p-4"}
    >
      <div className={"w-full"} ref={messageRef}>
        {message && <FormText status={"success"}>{message}</FormText>}
      </div>

      <FormFieldArray legend={"Personal"}>
        <div className={"flex-1 min-w-full md:min-w-[30rem]"}>
          <FormInput
            id={"fullName"}
            label={"Full Name"}
            name={"fullName"}
            placeholder={"Full Name"}
            register={register}
          />
          {errors.fullName && (
            <FormText status={"error"}>{errors.fullName.message}</FormText>
          )}
        </div>

        <div className={"flex-1 min-w-full sm:min-w-60 sm:max-w-60"}>
          <FormInput
            id={"dob"}
            label={"Date of Birth"}
            name={"dob"}
            placeholder={"Date of Birth"}
            type={"date"}
            register={register}
          />
          {errors.dob && (
            <FormText status={"error"}>{errors.dob.message}</FormText>
          )}
        </div>

        <div className={"flex-1 min-w-full sm:min-w-60 sm:max-w-60"}>
          <FormInput
            id={"race"}
            label={"Race"}
            name={"race"}
            placeholder={"Race"}
            register={register}
          />
          {errors.race && (
            <FormText status={"error"}>{errors.race.message}</FormText>
          )}
        </div>
      </FormFieldArray>

      <FormFieldArray legend={"Address"}>
        <div className={"flex-1 min-w-full sm:min-w-80"}>
          <FormInput
            id={"address.line1"}
            label={"Line 1"}
            name={"address.line1"}
            placeholder={"Address Line 1"}
            register={register}
          />
          {errors.address?.line1 && (
            <FormText status={"error"}>{errors.address.line1.message}</FormText>
          )}
        </div>
        <div className={"flex-1 min-w-full sm:min-w-80"}>
          <FormInput
            id={"address.line2"}
            label={"Line 2"}
            name={"address.line2"}
            placeholder={"Address Line 2"}
            register={register}
          />
        </div>
        <div className={"flex-1 min-w-full sm:min-w-80"}>
          <FormInput
            id={"address.city"}
            label={"City"}
            name={"address.city"}
            placeholder={"City"}
            register={register}
          />
          {errors.address?.city && (
            <FormText status={"error"}>{errors.address.city.message}</FormText>
          )}
        </div>
        <div className={"flex-1 min-w-full sm:min-w-80"}>
          <FormInput
            id={"address.state"}
            label={"State/Province"}
            name={"address.state"}
            placeholder={"State"}
            register={register}
          />
          {errors.address?.state && (
            <FormText status={"error"}>{errors.address.state.message}</FormText>
          )}
        </div>
        <div className={"flex-1 min-w-full sm:min-w-80"}>
          <FormInput
            id={"address.country"}
            label={"Country"}
            name={"address.country"}
            placeholder={"Country"}
            register={register}
          />
          {errors.address?.country && (
            <FormText status={"error"}>
              {errors.address.country.message}
            </FormText>
          )}
        </div>
      </FormFieldArray>

      <FormFieldArray
        legend={"Phone Numbers"}
        add={() => addPhone({ number: "" })}
      >
        {phoneFields.map((field, index) => (
          <FormField
            key={field.id}
            remove={
              phoneFields.length > 1 ? () => removePhone(index) : undefined
            }
          >
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`phoneNumbers.${index}.number`}
                name={`phoneNumbers.${index}.number`}
                placeholder={`Phone Number ${index + 1}`}
                type={"tel"}
                register={register}
              />
              {errors.phoneNumbers?.[index]?.number && (
                <FormText status={"error"}>
                  {errors.phoneNumbers[index]?.number.message}
                </FormText>
              )}
            </div>
          </FormField>
        ))}
      </FormFieldArray>

      <FormFieldArray
        legend={"Medical conditions"}
        add={() => addCondition({ condition: "", notes: "" })}
      >
        {conditionFields.map((field, index) => (
          <FormField key={field.id} remove={() => removeCondition(index)}>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`medicalConditions.${index}.condition`}
                label={`Condition`}
                name={`medicalConditions.${index}.condition`}
                placeholder={`Condition`}
                register={register}
              />
              {errors.medicalConditions?.[index]?.condition && (
                <FormText status={"error"}>
                  {errors.medicalConditions[index]?.condition.message}
                </FormText>
              )}
            </div>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`medicalConditions.${index}.notes`}
                label={`Notes`}
                name={`medicalConditions.${index}.notes`}
                placeholder={`Notes`}
                register={register}
              />
            </div>
          </FormField>
        ))}
      </FormFieldArray>

      <FormFieldArray
        legend={"Insurance"}
        add={() =>
          addInsurance({
            policyNumber: "",
            provider: "",
            nickname: "",
            policyHolder: "",
          })
        }
      >
        {insuranceFields.map((field, index) => (
          <FormField key={field.id} remove={() => removeInsurance(index)}>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`insurances.${index}.policyNumber`}
                label={`Policy Number`}
                name={`insurances.${index}.policyNumber`}
                placeholder={`Policy Number`}
                register={register}
              />
              {errors.insurances?.[index]?.policyNumber && (
                <FormText status={"error"}>
                  {errors.insurances[index]?.policyNumber.message}
                </FormText>
              )}
            </div>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`insurances.${index}.provider`}
                label={`Provider`}
                name={`insurances.${index}.provider`}
                placeholder={`Provider`}
                register={register}
              />
              {errors.insurances?.[index]?.provider && (
                <FormText status={"error"}>
                  {errors.insurances[index]?.provider.message}
                </FormText>
              )}
            </div>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`insurances.${index}.nickname`}
                label={`Nickname`}
                name={`insurances.${index}.nickname`}
                placeholder={`Nickname`}
                register={register}
              />
            </div>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`insurances.${index}.policyHolder`}
                label={`Policy Holder`}
                name={`insurances.${index}.policyHolder`}
                placeholder={`Policy Holder`}
                register={register}
              />
              {errors.insurances?.[index]?.policyHolder && (
                <FormText status={"error"}>
                  {errors.insurances[index]?.policyHolder.message}
                </FormText>
              )}
            </div>
          </FormField>
        ))}
      </FormFieldArray>

      <Button type="submit" disabled={!isDirty || isSubmitting}>
        Update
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
