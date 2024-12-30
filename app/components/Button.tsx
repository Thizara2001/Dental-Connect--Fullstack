import React from "react";

type ButtonProps = {
  disabled?: boolean;
  type: "submit" | "button";
  children: React.ReactNode;
  [key: string]: unknown;
};

export function Button({ disabled, type, children, ...props }: ButtonProps) {
  return (
    <button
      disabled={disabled}
      type={type}
      className={
        "px-4 py-2 text-sm font-medium text-white bg-blue-500 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-50"
      }
      {...props}
    >
      {children}
    </button>
  );
}