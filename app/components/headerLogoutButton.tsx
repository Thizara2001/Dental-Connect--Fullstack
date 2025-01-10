"use client";

import React, { ButtonHTMLAttributes } from "react";
import { Button } from "@/app/components/Button";
import { logout } from "@/app/actions/auth";

export type HeaderLogoutButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function HeaderLogoutButton({
  children,
  ...props
}: HeaderLogoutButtonProps) {
  return (
    <Button
      {...props}
      onClick={async () => {
        await logout();
        window.location.href = "/login";
      }}
    >
      {children}
    </Button>
  );
}
