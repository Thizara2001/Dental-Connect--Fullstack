import ProfileForm from "@/app/ui/patient/profile-form";
import { getPatient } from "@/app/lib/dal";

export default async function ProfilePage() {
  const patient = await getPatient();
  return (
    <div>
      <h1 className={"text-4xl mx-4 mt-16 mb-10"}>Patient Profile</h1>
      <ProfileForm patient={patient} />
    </div>
  );
}
