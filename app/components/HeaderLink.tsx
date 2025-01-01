import React from "react";
import Link from "next/link";

export function HeaderLink({
  href,
  children,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={
        "px-4 py-2 text-sm font-medium text-white bg-blue-500 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none"
      }
    >
      {children}
    </Link>
  );
}