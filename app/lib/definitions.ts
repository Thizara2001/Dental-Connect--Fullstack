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

const fullNameSchema = z
  .string()
  .nonempty({ message: "Full name is required." })
  .min(2, { message: "Full name must be at least 2 characters long." });

const dobSchema = z
  .string()
  .nonempty({ message: "Date of birth is required." })
  .date("Invalid date format.");

const addressSchema = z.object(
  {
    line1: z.string().nonempty({ message: "Address line 1 is required." }),
    line2: z.string().optional(),
    city: z.string().nonempty({ message: "City is required." }),
    state: z.string().nonempty({ message: "State/Province is required." }),
    country: z.string().nonempty({ message: "Country is required." }),
  },
  { required_error: "Address is required." },
);

const phoneNumberRegex =
  /^(?:\+?\d{1,3}[- ]?)?(?:\(?\d{3}\)?[- ]?)?\d{3}[- ]?\d{4}$/;

const phoneNumberSchema = z.object({
  number: z.string().regex(phoneNumberRegex, {
    message:
      "Invalid phone number. Must be 10 digits or a valid international format.",
  }),
});

const raceSchema = z.string().nonempty({ message: "Race is required." });

export const PatientProfileFormSchema = z.object({
  fullName: fullNameSchema,

  dob: dobSchema,

  address: addressSchema,

  phoneNumbers: z.array(phoneNumberSchema).nonempty({
    message: "At least one phone number is required.",
  }),

  race: raceSchema,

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

export const DentistProfileFormSchema = z.object({
  fullName: fullNameSchema,

  dob: dobSchema,

  address: addressSchema,

  phoneNumbers: z
    .array(phoneNumberSchema)
    .nonempty({ message: "At least one phone number is required." }),

  race: raceSchema,

  clinics: z
    .array(
      z.object({
        name: z.string().nonempty({ message: "Clinic name is required." }),
        address: addressSchema,
        phoneNumber: phoneNumberSchema,
      }),
    )
    .nonempty({ message: "At least one clinic is required." }),

  specialties: z
    .array(
      z.object({
        speciality: z
          .string()
          .nonempty({ message: "Specialty name is required." }),
        description: z.string().optional(),
      }),
    )
    .optional(),
});

export type Clinic = {
  name: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    country: string;
  };
  phoneNumber: { number: string };
};

export type Dentist = {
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
  clinics: Clinic[];
  specialties?: { speciality: string; description?: string }[];
};

export type DentistProfileFormResult = {
  errors?: ZodIssue[];
  message?: string;
};

export const DentistWithIdSchema = DentistProfileFormSchema.extend({
  _id: z.string(),
});

export type DentistWithId = z.infer<typeof DentistWithIdSchema>;

export const ScheduleSchema = z.object({
  clinic: z.string().nonempty({ message: "Clinic is required." }),
  days: z
    .object({
      sunday: z.boolean(),
      monday: z.boolean(),
      tuesday: z.boolean(),
      wednesday: z.boolean(),
      thursday: z.boolean(),
      friday: z.boolean(),
      saturday: z.boolean(),
    })
    .refine((days) => Object.values(days).some((day) => day === true), {
      message: "At least one day must be selected.",
    }),
  hours: z
    .array(
      z.object({
        start: z
          .string()
          .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
            message: "Start time must be a valid time.",
          })
          .nonempty({ message: "Start time is required." }),
        end: z
          .string()
          .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
            message: "End time must be a valid time.",
          })
          .nonempty({ message: "End time is required." }),
      }),
    )
    .nonempty({ message: "At least one set of hours is required." }),
});

export type Schedule = z.infer<typeof ScheduleSchema>;

export const ScheduleWithIdSchema = ScheduleSchema.extend({
  _id: z.string(),
});

export type ScheduleWithId = z.infer<typeof ScheduleWithIdSchema>;

export const AppointmentSchema = z.object({
  dentistId: z.string().nonempty({ message: "Dentist id is required." }),
  clinic: z.string().nonempty({ message: "Clinic is required." }),
  date: z
    .string()
    .nonempty({ message: "Date is required." })
    .date()
    .refine((date) => new Date(date) >= new Date(), {
      message: "Date must be in the future.",
    }),
  time: z
    .string()
    .nonempty({ message: "Time is required." })
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
      message: "Time must be a valid time.",
    }),
  reason: z.string().optional(),
  payment: z
    .object({
      cash: z.boolean(),
      card: z.boolean(),
      insurance: z.boolean(),
    })
    .refine(
      (payment) =>
        Object.values(payment).filter((method) => method === true).length > 0,
      { message: "Select at least one payment method." },
    ),
});

export type Appointment = z.infer<typeof AppointmentSchema>;
