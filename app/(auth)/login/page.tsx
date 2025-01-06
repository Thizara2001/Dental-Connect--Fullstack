import LoginForm from "@/app/ui/login-form";

export default function LoginPage() {
  return (
    <div className={"flex flex-col h-full justify-center"}>
      <div className={"flex flex-col items-center justify-center gap-6 flex-1"}>
        <h1 className={"text-4xl"}>Log in</h1>
        <LoginForm />
      </div>
    </div>
  );
}
