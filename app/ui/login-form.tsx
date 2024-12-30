"use client";

import { login } from "@/app/actions/auth";
import { useActionState } from "react";
import { FormError, FormInput } from "@/app/components/form";
import { Button } from "@/app/components/Button";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form
      action={action}
      className={
        "block p-4 m-4 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg"
      }
    >
      {state?.message && <FormError>{state.message}</FormError>}

      <FormInput
        id={"email"}
        label={"Email"}
        name={"email"}
        placeholder={"Email"}
      />
      {state?.errors?.email && <FormError>{state.errors.email}</FormError>}

      <FormInput
        id={"password"}
        label={"Password"}
        name={"password"}
        type={"password"}
        placeholder={"Password"}
      />
      {state?.errors?.password &&
        state.errors.password.map((error) => (
          <FormError key={error}>{error}</FormError>
        ))}

      <div className={"flex flex-row-reverse mt-4"}>
        <Button disabled={pending} type="submit">
          Login
        </Button>
      </div>
    </form>
  );
}