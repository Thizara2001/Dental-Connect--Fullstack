"use client";

import { signup } from "@/app/actions/auth";
import React, { useActionState } from "react";
import {
  FormError,
  FormInput,
  FormMessage,
  FormSelect,
} from "@/app/components/form";
import { Button } from "@/app/components/Button";

export default function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined);

  return (
    <form
      action={action}
      className={
        "block p-4 m-4 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg"
      }
    >
      {state?.message && <FormMessage>{state.message}</FormMessage>}

      <FormInput id="name" label="Name" name="name" placeholder="Name" />
      {state?.errors?.name && <FormError>{state.errors.name}</FormError>}

      <FormInput
        id="email"
        label="Email"
        name="email"
        placeholder="Email"
        type="email"
      />
      {state?.errors?.email && <FormError>{state.errors.email}</FormError>}

      <FormInput
        id="password"
        label="Password"
        name="password"
        placeholder="Password"
        type="password"
      />
      {state?.errors?.password &&
        state.errors.password.map((error) => (
          <FormError key={error}>{error}</FormError>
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
      {state?.errors?.role && <FormError>{state.errors.role}</FormError>}

      <div className={"flex flex-row-reverse mt-4"}>
        <Button type="submit" disabled={pending}>
          Sign up
        </Button>
      </div>
    </form>
  );
}