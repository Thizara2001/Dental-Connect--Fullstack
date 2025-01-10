"use client";

import { signup } from "@/app/actions/auth";
import React, { useActionState } from "react";
import { FormInput, FormSelect, FormText } from "@/app/components/form";
import { Button } from "@/app/components/Button";
import { SignupFormState } from "@/app/lib/definitions";

export default function SignupForm() {
  const [state, action, pending] = useActionState(
    async (_: SignupFormState, formData: FormData) => {
      const signupFormState = await signup(_, formData);
      if (signupFormState?.message?.startsWith("/")) {
        window.location.href = signupFormState.message;
      }
      return signupFormState;
    },
    undefined,
  );

  return (
    <form
      action={action}
      className={
        "flex flex-col gap-2 p-4 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg"
      }
    >
      {state?.message && <FormText status={"error"}>{state.message}</FormText>}

      <FormInput id="name" label="Name" name="name" placeholder="Name" />
      {state?.errors?.name && (
        <FormText status={"error"}>{state.errors.name}</FormText>
      )}

      <FormInput
        id="email"
        label="Email"
        name="email"
        placeholder="Email"
        type="email"
      />
      {state?.errors?.email && (
        <FormText status={"error"}>{state.errors.email}</FormText>
      )}

      <FormInput
        id="password"
        label="Password"
        name="password"
        placeholder="Password"
        type="password"
      />
      {state?.errors?.password &&
        state.errors.password.map((error) => (
          <FormText key={error} status={"error"}>
            {error}
          </FormText>
        ))}

      <FormSelect
        id="role"
        label="Role"
        name="role"
        options={[
          { value: "patient", display: "Patient" },
          { value: "dentist", display: "Dentist" },
        ]}
        defaultValue="patient"
      />
      {state?.errors?.role && (
        <FormText status={"error"}>{state.errors.role}</FormText>
      )}

      <div className={"flex flex-row-reverse mt-4"}>
        <Button type="submit" disabled={pending}>
          Sign up
        </Button>
      </div>
    </form>
  );
}
