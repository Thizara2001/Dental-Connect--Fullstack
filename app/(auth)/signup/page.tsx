import SignupForm from "@/app/ui/signup-form";

export default function SignupPage() {
  return (
    <div className={"flex flex-col h-full justify-center"}>
      <div className={"flex flex-col items-center justify-center gap-6 flex-1"}>
        <h1 className={"text-4xl"}>Sign Up</h1>
        <SignupForm />
      </div>
    </div>
  );
}
