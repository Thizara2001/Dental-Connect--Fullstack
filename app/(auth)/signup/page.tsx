import SignupForm from "@/app/ui/signup-form";

export default function SignupPage() {
  return (
    <div className={"flex flex-col items-center justify-center min-h-[80vh]"}>
      <h1 className={"text-4xl m-6"}>Sign Up</h1>
      <SignupForm />
    </div>
  );
}