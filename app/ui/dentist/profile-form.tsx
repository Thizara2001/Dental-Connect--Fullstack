"use client";

import React, { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DentistProfile, DentistProfileSchema } from "@/app/lib/definitions";
import { updateDentistProfile } from "@/app/actions/profile";
import {
  FormField,
  FormFieldArray,
  FormInput,
  FormText,
} from "@/app/components/form";
import { Button } from "@/app/components/Button";
import Icon from "@/app/components/Icon";

export default function ProfileForm({ dentist }: { dentist: DentistProfile }) {
  const [message, setMessage] = useState<string>();
  const messageRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(DentistProfileSchema),
    defaultValues: dentist,
  });

  const {
    fields: phoneFields,
    append: addPhone,
    remove: removePhone,
  } = useFieldArray({ control, name: "phoneNumbers" });
  const {
    fields: clinicFields,
    append: addClinic,
    remove: removeClinic,
  } = useFieldArray({
    control,
    name: "clinics",
  });
  const {
    fields: specialtyFields,
    append: addSpecialty,
    remove: removeSpecialty,
  } = useFieldArray({
    control,
    name: "specialties",
  });

  async function onSubmit(formData: DentistProfile) {
    const result = await updateDentistProfile(formData);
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
            Personal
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

      <FormFieldArray
        legend={
          <>
            <Icon icon={"clinic-medical"} className={"w-6"} />
            Clinics
          </>
        }
        add={() =>
          addClinic({
            name: "",
            address: { line1: "", line2: "", city: "", state: "", country: "" },
            phoneNumber: { number: "" },
          })
        }
      >
        {clinicFields.map((field, index) => (
          <FormField
            key={field.id}
            remove={
              clinicFields.length > 1 ? () => removeClinic(index) : undefined
            }
          >
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`clinics.${index}.name`}
                label={`Name`}
                name={`clinics.${index}.name`}
                placeholder={`Name`}
                register={register}
              />
              {errors.clinics?.[index]?.name && (
                <FormText status={"error"}>
                  {errors.clinics[index]?.name.message}
                </FormText>
              )}
            </div>
            <div>
              <FormFieldArray legend={"Address"} legendClassName={"text-base"}>
                <div className={"flex-1 min-w-full sm:min-w-80"}>
                  <FormInput
                    id={`clinics.${index}.address.line1`}
                    label={`Line 1`}
                    name={`clinics.${index}.address.line1`}
                    placeholder={`Address Line 1`}
                    register={register}
                  />
                  {errors.clinics?.[index]?.address?.line1 && (
                    <FormText status={"error"}>
                      {errors.clinics[index]?.address?.line1.message}
                    </FormText>
                  )}
                </div>
                <div className={"flex-1 min-w-full sm:min-w-80"}>
                  <FormInput
                    id={`clinics.${index}.address.line2`}
                    label={`Line 2`}
                    name={`clinics.${index}.address.line2`}
                    placeholder={`Address Line 2`}
                    register={register}
                  />
                </div>
                <div className={"flex-1 min-w-full sm:min-w-80"}>
                  <FormInput
                    id={`clinics.${index}.address.city`}
                    label={`City`}
                    name={`clinics.${index}.address.city`}
                    placeholder={`City`}
                    register={register}
                  />
                  {errors.clinics?.[index]?.address?.city && (
                    <FormText status={"error"}>
                      {errors.clinics[index]?.address?.city.message}
                    </FormText>
                  )}
                </div>
                <div className={"flex-1 min-w-full sm:min-w-80"}>
                  <FormInput
                    id={`clinics.${index}.address.state`}
                    label={`State/Province`}
                    name={`clinics.${index}.address.state`}
                    placeholder={`State`}
                    register={register}
                  />
                  {errors.clinics?.[index]?.address?.state && (
                    <FormText status={"error"}>
                      {errors.clinics[index]?.address?.state.message}
                    </FormText>
                  )}
                </div>
                <div className={"flex-1 min-w-full sm:min-w-80"}>
                  <FormInput
                    id={`clinics.${index}.address.country`}
                    label={`Country`}
                    name={`clinics.${index}.address.country`}
                    placeholder={`Country`}
                    register={register}
                  />
                  {errors.clinics?.[index]?.address?.country && (
                    <FormText status={"error"}>
                      {errors.clinics[index]?.address?.country.message}
                    </FormText>
                  )}
                </div>
              </FormFieldArray>
            </div>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`clinics.${index}.phoneNumber.number`}
                label={`Phone Number`}
                name={`clinics.${index}.phoneNumber.number`}
                placeholder={`Phone Number`}
                register={register}
              />
              {errors.clinics?.[index]?.phoneNumber?.number && (
                <FormText status={"error"}>
                  {errors.clinics[index]?.phoneNumber?.number.message}
                </FormText>
              )}
            </div>
          </FormField>
        ))}
      </FormFieldArray>

      <FormFieldArray
        legend={
          <>
            <Icon icon={"stethoscope"} className={"w-6"} />
            Specialties
          </>
        }
        add={() =>
          addSpecialty({
            speciality: "",
            description: "",
          })
        }
      >
        {specialtyFields.map((field, index) => (
          <FormField key={field.id} remove={() => removeSpecialty(index)}>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`specialties.${index}.speciality`}
                label={`Specialty`}
                name={`specialties.${index}.speciality`}
                placeholder={`Specialty`}
                register={register}
              />
              {errors.specialties?.[index]?.speciality && (
                <FormText status={"error"}>
                  {errors.specialties[index]?.speciality.message}
                </FormText>
              )}
            </div>
            <div className={"flex-1 min-w-full sm:min-w-80"}>
              <FormInput
                id={`specialties.${index}.description`}
                label={`Description`}
                name={`specialties.${index}.description`}
                placeholder={`Description`}
                register={register}
              />
              {errors.specialties?.[index]?.description && (
                <FormText status={"error"}>
                  {errors.specialties[index]?.description.message}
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
