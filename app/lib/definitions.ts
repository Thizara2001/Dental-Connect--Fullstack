import { z, ZodIssue } from "zod";

export type SessionPayload = {
  userId: string;
  role: string;
};

export const SignupFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long." })
    .trim(),
  email: z.string().email({ message: "Please enter a valid email." }).trim(),
  password: z
    .string()
    .min(8, { message: "Be at least 8 characters long" })
    .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
    .regex(/[0-9]/, { message: "Contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, {
      message: "Contain at least one special character.",
    })
    .trim(),
  role: z.string().regex(/^(patient|dentist)$/, { message: "Invalid role." }),
});

export type SignupFormState =
  | {
      errors?: {
        name?: string[];
        email?: string[];
        password?: string[];
        role?: string[];
      };
      message?: string;
    }
  | undefined;

export const LoginFormSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }).trim(),
  password: z
    .string()
    .min(8, { message: "Be at least 8 characters long" })
    .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
    .regex(/[0-9]/, { message: "Contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, {
      message: "Contain at least one special character.",
    })
    .trim(),
});

export type LoginFormState =
  | {
      errors?: {
        email?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;

const phoneNumberRegex =
  /^(?:\+?\d{1,3}[- ]?)?(?:\(?\d{3}\)?[- ]?)?\d{3}[- ]?\d{4}$/;

export const PatientProfileFormSchema = z.object({
  fullName: z
    .string()
    .nonempty({ message: "Full name is required." })
    .min(2, { message: "Full name must be at least 2 characters long." }),

  dob: z
    .string()
    .nonempty({ message: "Date of birth is required." })
    .date("Invalid date format."),

  address: z.object(
    {
      line1: z.string().nonempty({ message: "Address line 1 is required." }),
      line2: z.string().optional(),
      city: z.string().nonempty({ message: "City is required." }),
      state: z.string().nonempty({ message: "State/Province is required." }),
      country: z.string().nonempty({ message: "Country is required." }),
    },
    { required_error: "Address is required." },
  ),

  phoneNumbers: z
    .array(
      z.object({
        number: z.string().regex(phoneNumberRegex, {
          message:
            "Invalid phone number. Must be 10 digits or a valid international format.",
        }),
      }),
    )
    .nonempty({ message: "At least one phone number is required." }),

  race: z.string().nonempty({ message: "Race is required." }),

  medicalConditions: z
    .array(
      z.object({
        condition: z.string().nonempty({ message: "Condition is required." }),
        notes: z.string().optional(),
      }),
    )
    .optional(),

  insurances: z
    .array(
      z.object({
        policyNumber: z
          .string()
          .nonempty({ message: "Policy number is required." }),
        provider: z.string().nonempty({ message: "Provider is required." }),
        nickname: z.string().optional(),
        policyHolder: z
          .string()
          .min(2, {
            message: "Policy holder name should be at least 2 characters long.",
          })
          .optional(),
      }),
    )
    .optional(),
});

export type Patient = {
  fullName: string;
  dob: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    country: string;
  };
  phoneNumbers: { number: string }[];
  race: string;
  medicalConditions?: { condition: string; notes?: string }[];
  insurances?: {
    policyNumber: string;
    provider: string;
    nickname?: string;
    policyHolder: string;
  }[];
};

export type PatientProfileFormResult = {
  errors?: ZodIssue[];
  message?: string;
};
