import { getAppointment } from "@/app/lib/dal";
import AppointmentCard from "@/app/ui/appointment-card";
import ReviewForm from "@/app/ui/patient/review-form";

export default async function ReviewAppointmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const appointment = await getAppointment(id);
  if (!appointment) {
    return (
      <div
        className={
          "flex flex-col items-center justify-center fixed top-0 left-0 w-lvw h-lvh -z-10 select-none"
        }
      >
        <p className={"text-gray-500/80"}>Appointment Not Found</p>
      </div>
    );
  }
  return (
    <div className={"flex flex-col gap-4"}>
      <div
        className={
          "flex flex-row flex-wrap gap-4 items-center mx-4 mt-16 mb-10"
        }
      >
        <h1 className={"flex-1 text-4xl"}>Review Appointment</h1>
      </div>
      <AppointmentCard appointment={appointment} role="patient" noActions />
      <ReviewForm
        _id={appointment._id}
        rating={appointment.rating || 0}
        review={appointment.review}
        disabled={!!(appointment.rating || appointment.review)}
      />
    </div>
  );
}
