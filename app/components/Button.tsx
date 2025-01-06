import React from "react";

type ButtonProps = {
  purpose?: "primary" | "success" | "warning" | "danger";
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ purpose, children, ...props }: ButtonProps) {
  purpose = purpose || "primary";
  const colors = {
    primary:
      "bg-blue-500 hover:bg-blue-600 focus:ring-blue-500 active:bg-blue-700",
    success:
      "bg-green-500 hover:bg-green-600 focus:ring-green-500 active:bg-green-700",
    warning:
      "bg-yellow-500 hover:bg-yellow-600 focus:ring-yellow-500 active:bg-yellow-700",
    danger: "bg-red-500 hover:bg-red-600 focus:ring-red-500 active:bg-red-700",
  };
  return (
    <button
      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium text-white rounded-lg disabled:bg-gray-500 disabled:cursor-not-allowed focus:ring-2 focus:ring-offset-2 focus:outline-0 ${colors[purpose]}`}
      {...props}
    >
      {children}
    </button>
  );
}
