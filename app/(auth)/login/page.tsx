import LoginForm from "@/app/ui/login-form";

export default function LoginPage() {
  return (
    <div className={"flex flex-col items-center justify-center min-h-[80vh]"}>
      <h1 className={"text-4xl m-6"}>Log in</h1>
      <LoginForm />
    </div>
  );
}