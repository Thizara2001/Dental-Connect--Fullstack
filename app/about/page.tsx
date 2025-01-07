import Icon from "@/app/components/Icon";
import Image from "next/image";

export default async function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-start py-24 w-full">
        <h1 className="w-4/5 text-[2.5em] sm:text-[3.5em] font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
          About Us
        </h1>
        <div className="flex items-center gap-2 p-2 text-xl text-gray-500">
          Your trusted partner in dental care, bridging the gap between patients
          and dentists with seamless appointment management
          <div className="w-6 h-6">
            <Icon
              icon={["fas", "tooth"]}
              size={"xs"}
              className={"w-6 h-6 text-yellow-500"}
            />
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="flex flex-col items-center gap-8 my-16 p-8 w-full bg-foreground rounded-2xl">
        <h2 className="flex items-center gap-4 text-4xl font-bold text-blue-700">
          Our Mission{" "}
          <Icon
            icon={["fas", "bullseye"]}
            size={"2x"}
            className={"w-8 text-red-500"}
          />
        </h2>
        <p className="mt-4 text-background">
          At <strong className={"text-blue-700"}>Dental Connect</strong>, our
          mission is to make dental care accessible and effortless for everyone.
          We aim to connect patients with the best dentists while simplifying
          the booking process and enhancing the overall dental care experience.
        </p>
      </section>

      {/* Why Choose Us Section */}
      <section className="flex flex-col items-center gap-8 my-16 p-8 w-full text-background bg-foreground rounded-2xl">
        <h2 className="flex items-center gap-4 text-4xl font-bold text-blue-700">
          Why Choose Us{" "}
          <Icon
            icon={["fas", "question-circle"]}
            size={"2x"}
            className={"w-8 text-green-500"}
          />
        </h2>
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
              Seamless access to services, appointments, and consultations from
              anywhere.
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
              Our platform is designed to be user-friendly, so you can focus on
              what matters most—your smile!
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="flex flex-col items-center gap-8 my-16 p-8 w-full text-background bg-foreground rounded-2xl">
        <h2 className="flex items-center gap-4 text-4xl font-bold text-blue-700">
          Meet the Team{" "}
          <Icon
            icon={["fas", "users"]}
            size={"2x"}
            className={"w-8 text-green-500"}
          />
        </h2>
        <p className="mt-4 text-gray-600">
          We are a group of dedicated developers, designers, and dental experts
          working together to provide you with the best experience.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Team Members */}
          <div className="team-card text-center p-6 bg-white shadow-md rounded-md">
            <Image
              src="/images/dentist-member.png"
              width={500}
              height={500}
              alt="Team Member 1"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-gray-700">Dr. Jane Doe</h3>
            <p className="text-gray-600">Dental Consultant</p>
          </div>
          <div className="team-card text-center p-6 bg-white shadow-md rounded-md">
            <Image
              src="/images/developer-member.png"
              width={500}
              height={500}
              alt="Team Member 2"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-gray-700">John Smith</h3>
            <p className="text-gray-600">Lead Developer</p>
          </div>
          <div className="team-card text-center p-6 bg-white shadow-md rounded-md">
            <Image
              src="/images/support-member.png"
              width={500}
              height={500}
              alt="Team Member 3"
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-gray-700">Emily Davis</h3>
            <p className="text-gray-600">UI/UX Designer</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="flex flex-col items-center gap-8 my-16 p-8 w-full text-background bg-foreground rounded-2xl">
        <h2 className="flex items-center gap-4 text-4xl font-bold text-blue-700">
          Testimonials{" "}
          <Icon
            icon={["fas", "star"]}
            size={"2x"}
            className={"w-8 text-yellow-500"}
          />
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-thin">
          <div className="testimonial-card p-6 bg-background text-foreground shadow-xl rounded-md">
            <p>
              &#34;This app has transformed the way I manage my appointments.
              Highly recommend!&#34;
            </p>
            <p className="text-right text-gray-500/80 mt-4">- Sarah L.</p>
          </div>
          <div className="testimonial-card p-6 bg-background text-foreground shadow-md rounded-md">
            <p>
              &#34;Simple and reliable! The best dental app I&#39;ve used so
              far.&#34;
            </p>
            <p className="text-right text-gray-500/80 mt-4">- Dr. Mark W.</p>
          </div>
        </div>
      </section>
    </>
  );
}
