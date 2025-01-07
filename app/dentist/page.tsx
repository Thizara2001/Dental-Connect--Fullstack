import {
  getAppointmentCounts,
  getDentist,
  getDentistId,
  getScheduleCounts,
} from "@/app/lib/dal";
import Icon from "@/app/components/Icon";
import Link from "next/link";
import Image from "next/image";
import RatingViewer from "@/app/components/RatingViewer";
import { getAvgRating } from "@/app/actions/dentists";

export default async function Dentist() {
  const dentist = await getDentist();
  const appointmentCounts = await getAppointmentCounts();
  const scheduleCounts = await getScheduleCounts();
  const rating = await getAvgRating(await getDentistId());

  let ratingComment;

  if (rating === null) {
    ratingComment = "waiting for your first review!";
  } else if (rating < 3) {
    ratingComment = "Try harder!";
  } else if (rating < 5) {
    ratingComment = "Very Good!";
  } else {
    ratingComment = "Excellent!";
  }

  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-start py-24 w-full">
        <h1 className="w-4/5 text-[2.5em] sm:text-[3.5em] font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
          Welcome back, {dentist.fullName}!
        </h1>
        <p className="flex items-center gap-2 p-2 text-xl text-gray-500">
          We are glad to see you again
          <Icon
            icon={["fas", "smile-beam"]}
            size={"xs"}
            className={"w-4 text-yellow-500"}
          />
        </p>
        <div className="flex items-center gap-2 my-4 p-2">
          <RatingViewer rating={rating} />
          <p>{ratingComment}</p>
        </div>
      </section>
      {/*Appointments Section*/}
      <section className="flex items-center gap-8 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <Link
            href={"/dentist/appointments"}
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
                <span className={"text-green-500 font-bold"}>
                  {appointmentCounts.completed}
                </span>{" "}
                appointments in the past.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/*Schedules Section*/}
      <section className="flex items-center gap-8 mt-16 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <Link
            href={"/dentist/schedules"}
            className="flex items-center gap-2 text-4xl font-bold text-blue-700 underline"
          >
            Schedules
            <Icon icon={["fas", "arrow-right"]} className={"w-4 h-4"} />
          </Link>
          <div className="flex flex-col md:flex-row justify-around items-start gap-8">
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "calendar-alt"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Created</h3>
              </div>
              <p className="text-gray-600">
                You have{" "}
                <span className={"text-green-500 font-bold"}>
                  {scheduleCounts.schedules}
                </span>{" "}
                public schedules.
              </p>
            </div>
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
                  {scheduleCounts.clinics}
                </span>{" "}
                clinics with schedules.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "check"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Easy to use</h3>
              </div>
              <p className="text-gray-600">
                Create and manage your schedules with ease.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* New Schedule Section */}
      <section className={"mt-16 mb-4 w-full"}>
        <Image
          src={"/images/calender.jpg"}
          alt={"Schedules"}
          width={2048}
          height={2048}
          className={"w-full h-52 sm:h-72 lg:h-[32rem] object-cover rounded-lg"}
        />
        <div className={"relative -top-16 left-6 w-fit"}>
          <Link
            href={"/dentist/schedules/new"}
            className={
              "flex items-center gap-2 p-2 bg-blue-500 text-white rounded-md shadow-lg"
            }
          >
            Create a new Schedule
            <Icon icon={["fas", "arrow-right"]} className={"w-3 h-3"} />
          </Link>
        </div>
      </section>
      {/* Profile Section */}
      <section className="flex items-center gap-8 mb-8 p-8 w-full text-background bg-foreground rounded-xl">
        <div className="flex flex-col items-start gap-8">
          <Link
            href={"/dentist/profile"}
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
                  icon={["fas", "clinic-medical"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Clinics</h3>
              </div>
              <p className="text-gray-600">
                View and update clinics where you work.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 max-w-max">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "stethoscope"]}
                  size={"2x"}
                  className={"w-8 h-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Specialities</h3>
              </div>
              <p className="text-gray-600">
                View and update your medical specialities.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Support Section */}
      <section className={"mt-16 mb-4 w-full"}>
        <Image
          src={"/images/dentist-freedom.jpg"}
          alt={"Dentist Freedom"}
          width={2048}
          height={2048}
          className={"w-full h-52 sm:h-72 lg:h-[32rem] object-cover rounded-lg"}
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
