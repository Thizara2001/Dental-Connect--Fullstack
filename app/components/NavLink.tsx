import React from "react";
import Link from "next/link";

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={
        "px-4 py-2 text-lg font-semibold text-white text-nowrap hover:bg-blue-900 border border-transparent focus:outline-none"
      }
    >
      {children}
    </Link>
  );
}