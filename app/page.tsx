import Link from "next/link";
import Image from "next/image";
import Icon from "@/app/components/Icon";

export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center h-full w-full text-center">
        {/* Hero Section */}
        <h1 className="text-[3em] sm:text-[6em] font-bold bg-gradient-to-r from-green-500 to-blue-700 bg-clip-text text-transparent">
          Welcome to Dental Connect
        </h1>
        <p className="text-2xl text-gray-500">
          Your one-stop solution for all your dental needs
        </p>
        <Link
          href={"#why-choose-us"}
          className="flex items-center gap-1 m-4 text-xl text-gray-500/50"
        >
          <Icon icon={["fas", "arrow-down"]} size={"xs"} className={"w-4"} />
          Scroll down
        </Link>
      </div>

      <div className="flex flex-col items-center gap-24 w-full">
        {/* Why Choose Us Section */}
        <section
          className="flex flex-col items-center gap-16 w-4/5"
          id={"why-choose-us"}
        >
          <Image
            src={"/images/dentist.jpg"}
            alt={"Dentist"}
            width={2048}
            height={2048}
            className={
              "m-10 w-full h-64 sm:h-96 lg:h-[32rem] object-cover rounded-lg"
            }
            style={{ objectPosition: "top" }}
          />
          <h2 className="text-4xl font-bold text-blue-700">Why Choose Us</h2>
          <div className="flex flex-col md:flex-row justify-around items-start">
            <div className="flex flex-col gap-4 flex-1 p-4">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "shield-alt"]}
                  size={"2x"}
                  className={"w-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Reliability</h3>
              </div>
              <p className="text-gray-600">
                Trust us to provide top-notch dental care backed by years of
                expertise.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 p-4">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "user-friends"]}
                  size={"2x"}
                  className={"w-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Accessibility</h3>
              </div>
              <p className="text-gray-600">
                Seamless access to services, appointments, and consultations
                from anywhere.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-1 p-4">
              <div className={"flex items-center gap-4"}>
                <Icon
                  icon={["fas", "smile"]}
                  size={"2x"}
                  className={"w-8 text-blue-700"}
                />
                <h3 className="text-2xl font-semibold">Easy to Use</h3>
              </div>
              <p className="text-gray-600">
                Our platform is designed to be user-friendly, so you can focus
                on what matters most—your smile!
              </p>
            </div>
          </div>
        </section>

        {/* Our Dental Services Section */}
        <section className="flex flex-col items-center gap-16 w-4/5">
          <Image
            src={"/images/clinic.jpg"}
            alt={"Clinic"}
            width={2048}
            height={2048}
            className={
              "m-10 w-full h-64 sm:h-96 lg:h-[32rem] object-cover rounded-lg"
            }
          />
          <h2 className="text-4xl font-bold text-blue-700">
            Our Dental Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            <div className="p-4 bg-foreground rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-background">
                Routine Checkups
              </h3>
              <p className="text-gray-600">
                Regular exams to ensure your oral health is in top condition.
              </p>
            </div>
            <div className="p-4 bg-foreground rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-background">
                Teeth Whitening
              </h3>
              <p className="text-gray-600">
                Brighten your smile with our professional whitening services.
              </p>
            </div>
            <div className="p-4 bg-foreground rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-background">
                Orthodontic Consultations
              </h3>
              <p className="text-gray-600">
                Straighten your teeth with braces or Invisible-align solutions.
              </p>
            </div>
            <div className="p-4 bg-foreground rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-background">
                Dental Implants
              </h3>
              <p className="text-gray-600">
                Restore missing teeth with durable and natural-looking implants.
              </p>
            </div>
            <div className="p-4 bg-foreground rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-background">
                Emergency Care
              </h3>
              <p className="text-gray-600">
                Immediate assistance for urgent dental issues.
              </p>
            </div>
            <div className="p-4 bg-foreground rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-background">
                Preventive Care
              </h3>
              <p className="text-gray-600">
                Protect your oral health with cleanings and fluoride treatments.
              </p>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="flex flex-wrap items-center justify-center p-8 bg-gray-100 rounded-lg shadow-md w-4/5 font-thin">
          <Image
            src={"/images/satisfied-customer.jpg"}
            alt={"Satisfied Customer"}
            className={"rounded-full"}
            width={200}
            height={200}
          />
          <div className={"flex flex-col flex-1 p-8"}>
            <p className="text-4xl text-center text-blue-700 mb-6">
              &#34;Dental Connect made my dental care journey a breeze! &#34;
            </p>
            <p className={"text-center text-gray-600"}>
              - A satisfied customer
            </p>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section className="flex flex-col items-center p-10 m-10 w-4/5 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg shadow-lg">
          <h2 className="text-4xl font-bold">Book Your Appointment Today!</h2>
          <p className=" mt-2 text-xl">
            Don’t wait—start your journey to a healthier smile now.
          </p>
          <Link
            className="mt-3 p-2 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-gray-200"
            href={"/patient/appointments/new"}
          >
            Get Started
          </Link>
        </section>
      </div>
    </>
  );
}
