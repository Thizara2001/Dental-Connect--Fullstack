import {
  getAdmin,
  getAppointmentCounts,
  getClinicsCount,
  getMeetCounts,
  getUserCounts,
} from "@/app/lib/dal";
import Icon from "@/app/components/Icon";
import Link from "next/link";
import Image from "next/image";

export default async function Admin() {
  const admin = await getAdmin();
  const userCounts = await getUserCounts();
  const appointmentCounts = await getAppointmentCounts();
  const clinicCounts = await getClinicsCount();
  const meetCounts = await getMeetCounts();

  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-start py-24 w-full">
        <h1 className="w-4/5 text-[2.5em] sm:text-[3.5em] font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
          Welcome back, {admin.fullName}!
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
      {/* View Report Section */}
      <section className={"mt-16 mb-16 w-full"}>
        <Image
          src={"/images/reports.jpg"}
          alt={"Reports"}
          width={2048}
          height={2048}
          className={"w-full h-52 sm:h-72 lg:h-[32rem] object-cover rounded-lg"}
        />
      </section>
      {/*Users Section*/}
      <section className="flex items-center gap-8 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8 flex-1">
          <h2 className="flex items-center gap-2 text-4xl font-bold text-blue-700">
            Users
          </h2>
          <div className="flex flex-col md:flex-row justify-around items-start gap-2 w-full">
            <div className="flex flex-col items-center gap-4 flex-1 p-8 text-white bg-blue-900 rounded-xl">
              <div className={"flex items-center gap-4 w-full"}>
                <h3 className="text-lg font-semibold">Patients</h3>
              </div>
              <p className="text-[2.5em] sm:text-[3.5em] font-bold">
                {userCounts.patients}
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 flex-1 p-8 text-white bg-blue-900 rounded-xl">
              <div className={"flex items-center gap-4 w-full"}>
                <h3 className="text-lg font-semibold">Dentists</h3>
              </div>
              <p className="text-[2.5em] sm:text-[3.5em] font-bold">
                {userCounts.dentists}
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 flex-1 p-8 text-white bg-red-900 rounded-xl">
              <div className={"flex items-center gap-4 w-full"}>
                <h3 className="text-lg font-semibold">Admins</h3>
              </div>
              <p className="text-[2.5em] sm:text-[3.5em] font-bold">
                {userCounts.admins}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/*Appointments Section*/}
      <section className="flex items-center gap-8 my-16 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <h2 className="flex items-center gap-2 text-4xl font-bold text-blue-700">
            Appointments
          </h2>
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
                There are{" "}
                <span className={"text-red-700 font-bold"}>
                  {appointmentCounts.ongoing}
                </span>{" "}
                ongoing appointments.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "clock"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Scheduled</h3>
              </div>
              <p className="text-gray-600">
                There are{" "}
                <span className={"text-blue-700 font-bold"}>
                  {appointmentCounts.scheduled}
                </span>{" "}
                appointments scheduled.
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
                There are{" "}
                <span className={"text-green-700 font-bold"}>
                  {appointmentCounts.completed}
                </span>{" "}
                completed appointments.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Clinics Section */}
      <section className="flex items-center gap-8 my-16 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <h2 className="flex items-center gap-2 text-4xl font-bold text-blue-700">
            Clinics
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap justify-around items-stretch gap-8">
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "clinic-medical"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Clinics</h3>
              </div>
              <p className="text-gray-600">
                There are{" "}
                <span className={"text-blue-700 font-bold"}>
                  {clinicCounts}
                </span>{" "}
                clinics on the platform
              </p>
            </div>
          </div>
        </div>
      </section>
      {/*Meets Section*/}
      <section className="flex items-center gap-8 my-16 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <h2 className="flex items-center gap-2 text-4xl font-bold text-blue-700">
            Meets
          </h2>
          <div className="flex flex-col md:flex-row justify-around items-start gap-8">
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "hourglass-half"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Ongoing</h3>
              </div>
              <p className="text-gray-600">
                There are{" "}
                <span className={"text-red-700 font-bold"}>
                  {meetCounts.ongoing}
                </span>{" "}
                ongoing meets.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "user-clock"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Pending</h3>
              </div>
              <p className="text-gray-600">
                There are{" "}
                <span className={"text-blue-700 font-bold"}>
                  {meetCounts.pending}
                </span>{" "}
                future meets pending.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "calendar-check"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Ended</h3>
              </div>
              <p className="text-gray-600">
                There are{" "}
                <span className={"text-green-700 font-bold"}>
                  {meetCounts.ended}
                </span>{" "}
                ended meets.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Profile Section */}
      <section className="flex items-center gap-8 mb-8 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <Link
            href={"/admin/profile"}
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
                  icon={["fas", "warning"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Accountability</h3>
              </div>
              <p className="text-gray-600">
                As an admin, you are responsible for the platform.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "recycle"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Update often</h3>
              </div>
              <p className="text-gray-600">
                Keep the platform up to date with the latest information.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
