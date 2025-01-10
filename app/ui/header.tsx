import Image from "next/image";
import React from "react";
import { verifySession } from "@/app/lib/session";
import { HeaderLink } from "@/app/components/HeaderLink";
import NavLink from "@/app/components/NavLink";
import Icon from "@/app/components/Icon";
import Link from "next/link";
import HeaderLogoutButton from "@/app/components/headerLogoutButton";

export default async function Header() {
  const { isAuth, role } = await verifySession();

  return (
    <div>
      <header className="flex flex-col sm:flex-row items-center justify-around flex-wrap p-4 gap-4 bg-blue-950 rounded-b-3xl">
        <Link
          href={"/"}
          className={
            "flex flex-row items-center gap-4 justify-center sm:justify-start"
          }
        >
          <Image src={"/images/logo.png"} alt={"Logo"} width={50} height={50} />
          <h1 className={"min-w-min text-nowrap text-2xl font-bold text-white"}>
            Dental Connect
          </h1>
        </Link>
        <div className={"w-full sm:w-auto sm:flex-1 overflow-x-auto"}>
          <nav className={"flex flex-row items-center"}>
            {(!isAuth || role === "patient") && (
              <NavLink href={"/patient/appointments/new"}>
                Book an Appointment
              </NavLink>
            )}
            <NavLink href={"/about"}>About</NavLink>
            <NavLink href={"/support"}>Support</NavLink>
          </nav>
        </div>
        <div className={"flex flex-row items-center gap-2"}>
          {isAuth ? (
            <>
              <HeaderLink href={`/${role}`}>
                <Icon icon={["fas", "user"]} className={"w-5"} />
                Dashboard
              </HeaderLink>
              <HeaderLogoutButton>
                <Icon icon={["fas", "sign-out"]} className={"w-5"} />
                Logout
              </HeaderLogoutButton>
            </>
          ) : (
            <>
              <HeaderLink href={"/login"}>
                <Icon icon={["fas", "sign-in"]} className={"w-5"} />
                Login
              </HeaderLink>
              <HeaderLink href={"/signup"}>
                <Icon icon={["fas", "user-plus"]} className={"w-5"} />
                Signup
              </HeaderLink>
            </>
          )}
        </div>
      </header>
    </div>
  );
}
