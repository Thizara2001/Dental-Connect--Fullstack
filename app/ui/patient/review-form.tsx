"use client";

import React, { useState } from "react";
import { FormRating, FormText, FormTextArea } from "@/app/components/form";
import {
  ReviewAppointment,
  ReviewAppointmentSchema,
} from "@/app/lib/definitions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useController, useForm } from "react-hook-form";
import { reviewAppointment } from "@/app/actions/appointment";
import { Button } from "@/app/components/Button";

export default function ReviewForm({
  disabled,
  ...review
}: ReviewAppointment & { disabled: boolean }) {
  const [isEditable, setIsEditable] = useState<boolean>(!disabled);
  const [message, setMessage] = useState<string>();
  const messageRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(ReviewAppointmentSchema),
    defaultValues: review,
  });

  const {
    field: { value: rating },
  } = useController({
    name: "rating",
    control,
  });

  const setRating = (value: number) => {
    setValue("rating", value, { shouldDirty: true });
  };

  async function onSubmit(formData: ReviewAppointment) {
    const result = await reviewAppointment(formData);
    setMessage(result.message);
    setIsEditable(false);
    reset(formData);
    messageRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function onReset() {
    reset();
  }

  return (
    <form className={"flex flex-col gap-4"} onSubmit={handleSubmit(onSubmit)}>
      <div className={"w-full"} ref={messageRef}>
        {message && <FormText status={"success"}>{message}</FormText>}
      </div>
      <div>
        <FormRating
          id={"rating"}
          name={"rating"}
          label={"Rating"}
          rating={rating}
          setRating={setRating}
          register={register}
          disabled={!isEditable}
        />
        {errors.rating && (
          <FormText status={"error"}>{errors.rating.message}</FormText>
        )}
      </div>
      <div>
        <FormTextArea
          id={"review"}
          name={"review"}
          label={"Review"}
          register={register}
          disabled={!isEditable}
          placeholder={"Write your review here"}
        />
        {errors.review && (
          <FormText status={"error"}>{errors.review.message}</FormText>
        )}
      </div>
      <div className={`${isEditable ? "flex" : "hidden"} flex-wrap gap-2`}>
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
