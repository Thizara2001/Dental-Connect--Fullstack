import React from "react";
import { Button } from "@/app/components/Button";
import Icon from "@/app/components/Icon";

type FormLabelProps = {
  htmlFor: string;
  children: React.ReactNode;
};

export function FormLabel({ htmlFor, children }: FormLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={"block mb-1 text-sm font-semibold text-gray-500"}
    >
      {children}
    </label>
  );
}

type FormInputProps = {
  id: string;
  label?: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function FormInput({
  id,
  label,
  name,
  register,
  ...props
}: FormInputProps) {
  if (!register) {
    register = (name: string) => {
      return { name };
    };
  }
  return (
    <div className={"flex-1"}>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      <input
        id={id}
        className={
          "w-full px-4 py-2 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        {...props}
        {...register(name)}
      />
    </div>
  );
}

type FormSelectProps = {
  id: string;
  label?: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
  options: { value: string; display: string }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function FormSelect({
  id,
  label,
  name,
  register,
  options,
  ...props
}: FormSelectProps) {
  if (!register) {
    register = (name: string) => {
      return { name };
    };
  }

  return (
    <div>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      <select
        id={id}
        className={
          "w-full px-4 py-2 bg-gray-50 border border-gray-300 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        {...props}
        {...register(name)}
      >
        {options.map((option) => (
          <option key={option.value + option.display} value={option.value}>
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

export function FormFieldArray({
  legend,
  add,
  legendClassName,
  children,
}: {
  legend?: React.ReactNode;
  add?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  legendClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={"flex flex-col gap-6 p-2 w-full"}>
      {legend && (
        <p
          className={`flex items-center gap-2 mb-2 font-bold text-2xl text-gray-500 ${legendClassName}`}
        >
          {legend}
        </p>
      )}
      <div className={"flex flex-row flex-wrap gap-4"}>
        {children}
        {add && (
          <div className={"flex-1 min-w-full"}>
            <Button type="button" onClick={add}>
              <Icon icon={"plus"} className={"w-6"} />
              Add
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FormField({
  remove,
  children,
}: {
  remove?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        "flex flex-row flex-wrap gap-4 p-2 rounded-lg outline outline-1 outline-gray-500/50"
      }
    >
      {children}
      <Button
        purpose={"danger"}
        type="button"
        onClick={remove}
        disabled={!remove}
      >
        <Icon icon={"minus"} className={"w-6"} />
        Remove
      </Button>
    </div>
  );
}

type FormCheckboxProps = {
  id: string;
  label: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function FormCheckbox({
  id,
  label,
  name,
  register,
  ...props
}: FormCheckboxProps) {
  if (!register) {
    register = (name: string) => {
      return { name };
    };
  }

  return (
    <div className={"flex items-center gap-2"}>
      <input
        id={id}
        type={"checkbox"}
        className={
          "w-4 h-4 text-blue-500 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        {...props}
        {...register(name)}
      />
      <FormLabel htmlFor={id}>{label}</FormLabel>
    </div>
  );
}

type FormTextAreaProps = {
  id: string;
  label?: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function FormTextArea({
  id,
  label,
  name,
  register,
  ...props
}: FormTextAreaProps) {
  if (!register) {
    register = (name: string) => {
      return { name };
    };
  }

  return (
    <div className={"flex-1"}>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      <textarea
        id={id}
        className={
          "w-full px-4 py-2 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        }
        {...props}
        {...register(name)}
      />
    </div>
  );
}

type FormRatingProps = {
  id: string;
  label?: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
  rating: number;
  setRating: (rating: number) => void;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function FormRating({
  id,
  label,
  name,
  register,
  rating,
  setRating,
  disabled,
  ...props
}: FormRatingProps) {
  if (!register) {
    register = (name: string) => {
      return { name };
    };
  }

  return (
    <div className={"flex flex-col gap-2"}>
      {label && <FormLabel htmlFor={id}>{label}</FormLabel>}
      <input
        id={id}
        type={"hidden"}
        {...props}
        {...register(name)}
        disabled={disabled}
      />
      <div className={"flex items-center gap-2"}>
        <FormRatingStar
          position={1}
          rating={rating}
          setRating={setRating}
          disabled={disabled}
        />
        <FormRatingStar
          position={2}
          rating={rating}
          setRating={setRating}
          disabled={disabled}
        />
        <FormRatingStar
          position={3}
          rating={rating}
          setRating={setRating}
          disabled={disabled}
        />
        <FormRatingStar
          position={4}
          rating={rating}
          setRating={setRating}
          disabled={disabled}
        />
        <FormRatingStar
          position={5}
          rating={rating}
          setRating={setRating}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

type FormRatingStarProps = {
  position: number;
  rating: number;
  setRating: (rating: number) => void;
  disabled?: boolean;
};

export function FormRatingStar({
  position,
  rating,
  setRating,
  disabled,
}: FormRatingStarProps) {
  return (
    <button
      type={"button"}
      className={`w-10 h-10`}
      onClick={() => setRating(position)}
      disabled={disabled}
    >
      <Icon
        icon={rating >= position ? ["fas", "star"] : ["far", "star"]}
        className={"w-10 h-10 text-yellow-500"}
      />
    </button>
  );
}
