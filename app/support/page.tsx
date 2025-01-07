import Icon from "@/app/components/Icon";
import Link from "next/link";

export default async function Support() {
  return (
    <div
      className={
        "flex flex-col justify-center items-center gap-16 h-full w-full"
      }
    >
      <h1 className="text-[2.5em] sm:text-[3.5em] font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
        Customer Support
      </h1>
      <div className={"flex flex-col sm:flex-row gap-4"}>
        <div
          className={
            "flex items-start flex-col gap-4 p-8 text-background bg-foreground rounded-2xl"
          }
        >
          <div className={"flex items-center flex-col sm:flex-row gap-4"}>
            <Icon
              icon={["fab", "whatsapp"]}
              size={"2x"}
              className={"w-8 h-8 text-green-500"}
            />
            <h3 className="text-2xl font-semibold">WhatsApp</h3>
          </div>
          <p>
            <Link
              href={"https://wa.me/0123456789"}
              className={"text-blue-500 hover:underline hover:text-blue-700"}
            >
              +94-12-345-6789
            </Link>
          </p>
          <p className="text-gray-600/70">
            Contact us on WhatsApp for any queries or support.
          </p>
        </div>
        <div
          className={
            "flex items-start flex-col gap-4 p-8 text-background bg-foreground rounded-2xl"
          }
        >
          <div className={"flex items-center flex-col sm:flex-row gap-4"}>
            <Icon
              icon={["far", "envelope"]}
              size={"2x"}
              className={"w-8 h-8 text-amber-500"}
            />
            <h3 className="text-2xl font-semibold">Email</h3>
          </div>
          <p>
            <Link
              href={"mailto:info@dental.com"}
              className={"text-blue-500 hover:underline hover:text-blue-700"}
            >
              info@dental.com
            </Link>
          </p>
          <p className="text-gray-600/70">
            Drop us an email and we&#39;ll get back to you as soon as possible.
          </p>
        </div>
      </div>
    </div>
  );
}
