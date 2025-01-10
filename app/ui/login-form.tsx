"use client";

import { login } from "@/app/actions/auth";
import { useActionState } from "react";
import { FormInput, FormText } from "@/app/components/form";
import { Button } from "@/app/components/Button";
import { SignupFormState } from "@/app/lib/definitions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(
    async (_: SignupFormState, formData: FormData) => {
      const signupFormState = await login(_, formData);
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

      <FormInput
        id={"email"}
        label={"Email"}
        name={"email"}
        placeholder={"Email"}
      />
      {state?.errors?.email && (
        <FormText status={"error"}>{state.errors.email}</FormText>
      )}

      <FormInput
        id={"password"}
        label={"Password"}
        name={"password"}
        type={"password"}
        placeholder={"Password"}
      />
      {state?.errors?.password &&
        state.errors.password.map((error) => (
          <FormText key={error} status={"error"}>
            {error}
          </FormText>
        ))}

      <div className={"flex flex-row-reverse mt-4"}>
        <Button disabled={pending} type="submit">
          Login
        </Button>
      </div>
    </form>
  );
}
