import React from "react";

type FormLabelProps = {
  htmlFor: string;
  children: React.ReactNode;
};

export function FormLabel({ htmlFor, children }: FormLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={"block mb-1 text-sm font-semibold text-gray-700"}
    >
      {children}
    </label>
  );
}

type FormInputProps = {
  id: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function FormInput({ id, label, ...props }: FormInputProps) {
  return (
    <div>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      <input
        id={id}
        className={
          "w-full px-4 py-2 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        {...props}
      />
    </div>
  );
}

type FormSelectProps = {
  id: string;
  label: string;
  options: { value: string; display: string }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function FormSelect({ id, label, options, ...props }: FormSelectProps) {
  return (
    <div>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      <select
        id={id}
        className={
          "w-full px-4 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.display}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FormText({
  status,
  children,
}: {
  status?: "info" | "success" | "warn" | "error";
  children: React.ReactNode;
}) {
  status = status || "info";
  const colors = {
    info: "",
    success: "text-green-500",
    warn: "text-yellow-500",
    error: "text-red-500",
  };
  return (
    <p className={`block text-xs font-medium ${colors[status]}`}>{children}</p>
  );
}