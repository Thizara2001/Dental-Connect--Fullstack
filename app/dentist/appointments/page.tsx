import { getAppointments } from "@/app/lib/dal";
import AppointmentCard from "@/app/ui/appointment-card";

export default async function AppointmentsPage() {
  const appointments = await getAppointments();

  return (
    <div className={"flex flex-col gap-4"}>
      <div
        className={
          "flex flex-row flex-wrap gap-4 items-center mx-4 mt-16 mb-10"
        }
      >
        <h1 className={"flex-1 text-4xl"}>Appointments</h1>
      </div>
      <div className={"flex flex-row flex-wrap gap-4 p-4"}>
        {appointments.length !== 0 ? (
          appointments.map((appointment) => (
            <div
              key={appointment._id}
              className={"w-full sm:flex-1 sm:min-w-80 sm:max-w-[30rem]"}
            >
              <AppointmentCard appointment={appointment} role={"dentist"} />
            </div>
          ))
        ) : (
          <p>No appointments found</p>
        )}
      </div>
    </div>
  );
}
