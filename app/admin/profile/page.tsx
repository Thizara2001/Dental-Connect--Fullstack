import { getAdmin } from "@/app/lib/dal";
import ProfileForm from "@/app/ui/admin/profile-form";

export default async function ProfilePage() {
  const admin = await getAdmin();
  return (
    <div>
      <h1 className={"text-4xl mx-4 mt-16 mb-10"}>Admin Profile</h1>
      <ProfileForm admin={admin} />
    </div>
  );
}
