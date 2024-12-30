import React from "react";

type FormInputProps = {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  type?: string;
};

export function FormInput({
  id,
  label,
  name,
  placeholder,
  type,
}: FormInputProps) {
  return (
    <div className={"mt-2"}>
      <label
        htmlFor={id}
        className={"block text-sm font-semibold text-gray-700"}
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        placeholder={placeholder}
        className={
          "w-full px-4 py-2 mt-1 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        type={type}
      />
    </div>
  );
}

type FormSelectProps = {
  id: string;
  label: string;
  name: string;
  options: { value: string; display: string }[];
  defaultValue?: string;
};

export function FormSelect({
  id,
  label,
  name,
  options,
  defaultValue,
}: FormSelectProps) {
  return (
    <div className={"mt-2"}>
      <label
        htmlFor={id}
        className={"block text-sm font-semibold text-gray-700"}
      >
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        className={
          "w-full px-4 py-2 mt-1 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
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

export function FormError({ children }: { children: React.ReactNode }) {
  return <p className={"block text-xs font-medium text-red-500"}>{children}</p>;
}

export function FormMessage({ children }: { children: React.ReactNode }) {
  return (
    <p className={"block text-xs font-medium text-green-700"}>{children}</p>
  );
}