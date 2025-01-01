import Image from "next/image";
import React from "react";
import { verifySession } from "@/app/lib/session";
import { HeaderLink } from "@/app/components/HeaderLink";

export default async function Header() {
  const { isAuth } = await verifySession();

  return (
    <div>
      <header className="flex flex-col sm:flex-row items-center justify-around flex-wrap p-4 gap-4 bg-blue-950">
        <div
          className={
            "flex flex-row items-center gap-4 flex-1 justify-center sm:justify-start"
          }
        >
          <Image src={"/images/logo.png"} alt={"Logo"} width={50} height={50} />
          <h1 className={"min-w-min text-nowrap text-2xl font-bold text-white"}>
            Dental Connect
          </h1>
        </div>
        <div className={"flex flex-row items-center gap-2"}>
          {isAuth ? (
            <HeaderLink href={"/logout"}>Logout</HeaderLink>
          ) : (
            <>
              <HeaderLink href={"/login"}>Login</HeaderLink>
              <HeaderLink href={"/signup"}>Signup</HeaderLink>
            </>
          )}
        </div>
      </header>
    </div>
  );
}