import { getAppointmentCounts, getPatient } from "@/app/lib/dal";
import Icon from "@/app/components/Icon";
import Link from "next/link";
import Image from "next/image";

export default async function Patient() {
  const patient = await getPatient();
  const appointmentCounts = await getAppointmentCounts();

  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-start py-24 w-full">
        <h1 className="w-4/5 text-[2.5em] sm:text-[3.5em] font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
          Welcome back, {patient.fullName}!
        </h1>
        <p className="flex items-center gap-2 p-2 text-xl text-gray-500">
          We are glad to see you again
          <Icon
            icon={["fas", "smile-beam"]}
            size={"xs"}
            className={"w-4 text-yellow-500"}
          />
        </p>
      </section>
      {/*Appointments Section*/}
      <section className="flex items-center gap-8 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <Link
            href={"/patient/appointments"}
            className="flex items-center gap-2 text-4xl font-bold text-blue-700 underline"
          >
            Appointments
            <Icon icon={["fas", "arrow-right"]} className={"w-4 h-4"} />
          </Link>
          <div className="flex flex-col md:flex-row justify-around items-start gap-8">
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "calendar-check"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Ongoing</h3>
              </div>
              <p className="text-gray-600">
                You have{" "}
                <span className={"text-red-700 font-bold"}>
                  {appointmentCounts.ongoing}
                </span>{" "}
                ongoing appointments.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "user-clock"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Scheduled</h3>
              </div>
              <p className="text-gray-600">
                You have{" "}
                <span className={"text-blue-700 font-bold"}>
                  {appointmentCounts.scheduled}
                </span>{" "}
                future appointments pending.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "calendar-alt"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Completed</h3>
              </div>
              <p className="text-gray-600">
                You have completed{" "}
                <span className={"text-green-700 font-bold"}>
                  {appointmentCounts.completed}
                </span>{" "}
                appointments in the past.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* New Appointment Section */}
      <section className={"mt-16 mb-4 w-full"}>
        <Image
          src={"/images/calender.jpg"}
          alt={"Appointments"}
          width={2048}
          height={2048}
          className={"w-full h-52 sm:h-72 lg:h-[32rem] object-cover rounded-lg"}
        />
        <div className={"relative -top-16 left-6 w-fit"}>
          <Link
            href={"/patient/appointments/new"}
            className={
              "flex items-center gap-2 p-2 bg-blue-500 text-white rounded-md shadow-lg"
            }
          >
            Book a new appointment
            <Icon icon={["fas", "arrow-right"]} className={"w-3 h-3"} />
          </Link>
        </div>
      </section>
      {/* Profile Section */}
      <section className="flex items-center gap-8 mb-8 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <Link
            href={"/patient/profile"}
            className="flex items-center gap-2 text-4xl font-bold text-blue-700 underline"
          >
            Profile
            <Icon icon={["fas", "arrow-right"]} className={"w-4 h-4"} />
          </Link>
          <div className="flex flex-col md:flex-row flex-wrap justify-around items-stretch gap-8">
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "user"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Personal Information</h3>
              </div>
              <p className="text-gray-600">
                View and update your personal information.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "file-medical"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Medical History</h3>
              </div>
              <p className="text-gray-600">
                View and update your medical history.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "credit-card"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Billing Information</h3>
              </div>
              <p className="text-gray-600">
                View and update your billing information.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Support Section */}
      <section className={"mt-16 mb-4 w-full"}>
        <Image
          src={"/images/patient-freedom.jpg"}
          alt={"Patient Freedom"}
          width={2048}
          height={2048}
          className={"w-full h-52 sm:h-72 lg:h-[32rem] object-cover rounded-lg"}
          style={{ objectPosition: "top" }}
        />
        <div className={"relative -top-16 left-6 w-fit"}>
          <Link
            href={"/support"}
            className={
              "flex items-center gap-2 p-2 bg-blue-500 text-white rounded-md shadow-lg"
            }
          >
            Contact Support
            <Icon icon={["fas", "arrow-right"]} className={"w-3 h-3"} />
          </Link>
        </div>
      </section>
    </>
  );
}
