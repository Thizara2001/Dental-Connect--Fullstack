"use client";

import React, { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminProfile, AdminProfileSchema } from "@/app/lib/definitions";
import {
  FormField,
  FormFieldArray,
  FormInput,
  FormText,
} from "@/app/components/form";
import { Button } from "@/app/components/Button";
import { updateAdminProfile } from "@/app/actions/profile";
import Icon from "@/app/components/Icon";

export default function ProfileForm({ admin }: { admin: AdminProfile }) {
  const [message, setMessage] = useState<string>();
  const messageRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(AdminProfileSchema),
    defaultValues: admin,
  });

  const {
    fields: phoneFields,
    append: addPhone,
    remove: removePhone,
  } = useFieldArray({ control, name: "phoneNumbers" });

  async function onSubmit(formData: AdminProfile) {
    const result = await updateAdminProfile(formData);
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
      className={"flex flex-row flex-wrap gap-10 p-4"}
    >
      <div className={"w-full"} ref={messageRef}>
        {message && <FormText status={"success"}>{message}</FormText>}
      </div>

      <FormFieldArray
        legend={
          <>
            <Icon icon={"user"} className={"w-6"} />
            Personal Information
          </>
        }
      >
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

      <FormFieldArray
        legend={
          <>
            <Icon icon={"home"} className={"w-6"} />
            Home Address
          </>
        }
      >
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
        legend={
          <>
            <Icon icon={"phone"} className={"w-6"} />
            Phone Numbers
          </>
        }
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

      <div className={"flex gap-2 flex-wrap w-full"}>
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
      </div>
    </form>
  );
}
