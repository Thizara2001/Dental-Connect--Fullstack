import { getDentist } from "@/app/lib/dal";
import ProfileForm from "@/app/ui/dentist/profile-form";

export default async function ProfilePage() {
  const dentist = await getDentist();
  return (
    <div>
      <h1 className={"text-4xl mx-4 mt-16 mb-10"}>Dentist Profile</h1>
      <ProfileForm dentist={dentist} />
    </div>
  );
}
