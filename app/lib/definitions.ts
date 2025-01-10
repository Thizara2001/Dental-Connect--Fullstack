import { z, ZodIssue } from "zod";
import { ObjectId } from "bson";

export type SessionPayload = {
  userId: string;
  role: string;
};

export type MeetTokenPayload = {
  meetId: string;
  userId: string;
  role: string;
};

const PasswordSchema = z
  .string()
  .min(8, { message: "Be at least 8 characters long" })
  .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
  .regex(/[0-9]/, { message: "Contain at least one number." })
  .regex(/[^a-zA-Z0-9]/, {
    message: "Contain at least one special character.",
  })
  .trim();

export const UserSchema = z.object({
  _id: z.string(),
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long." })
    .trim(),
  email: z.string().email({ message: "Please enter a valid email." }).trim(),
  passwordHash: z.string(),
  role: z
    .string()
    .regex(/^(patient|dentist|admin)$/, { message: "Invalid role." }),
});

export type User = z.infer<typeof UserSchema>;

export type DbUser = Omit<User, "_id">;

export const SignupSchema = UserSchema.omit({
  _id: true,
  passwordHash: true,
  role: true,
}).extend({
  password: PasswordSchema,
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

export const LoginSchema = UserSchema.pick({
  email: true,
}).extend({
  password: PasswordSchema,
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

const GenericPersonSchema = z.object({
  _id: z.string(),

  userId: z.string().nonempty({ message: "User id is required." }),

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
    .nonempty({
      message: "At least one phone number is required.",
    }),

  race: z.string().nonempty({ message: "Race is required." }),
});

export const PatientSchema = GenericPersonSchema.extend({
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

export type Patient = z.infer<typeof PatientSchema>;

export type DbPatient = Omit<Patient, "_id" | "userId"> & {
  userId: ObjectId;
};

export const PatientProfileSchema = PatientSchema.omit({
  _id: true,
  userId: true,
});

export type PatientProfile = z.infer<typeof PatientProfileSchema>;

export const UpdatePatientProfileSchema = PatientSchema.omit({
  _id: true,
  userId: true,
});

export type UpdatePatientProfile = z.infer<typeof UpdatePatientProfileSchema>;

export type PatientProfileFormResult = {
  errors?: ZodIssue[];
  message?: string;
};

const ClinicSchema = z.object({
  _id: z.string(),
  name: z.string().nonempty({ message: "Clinic name is required." }),
  address: addressSchema,
  phoneNumber: phoneNumberSchema,
});

export type Clinic = z.infer<typeof ClinicSchema>;

export type DbClinic = Omit<Clinic, "_id">;

export const DentistSchema = GenericPersonSchema.extend({
  clinics: z
    .array(z.string().nonempty())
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

export type Dentist = z.infer<typeof DentistSchema>;

export type DbDentist = Omit<Dentist, "_id" | "userId" | "clinics"> & {
  userId: ObjectId;
  clinics: Array<ObjectId>;
};

export const DentistProfileSchema = DentistSchema.omit({
  _id: true,
  userId: true,
  clinics: true,
}).extend({
  clinics: z
    .array(
      ClinicSchema.omit({
        _id: true,
      }).extend({
        _id: z.string().optional(),
      }),
    )
    .nonempty({ message: "At least one clinic is required." }),
});

export type DentistProfile = z.infer<typeof DentistProfileSchema>;

export const UpdateDentistProfileSchema = DentistSchema.omit({
  _id: true,
  userId: true,
}).extend({
  clinics: z
    .array(
      ClinicSchema.omit({
        _id: true,
      }).extend({
        _id: z.string().optional(),
      }),
    )
    .nonempty({ message: "At least one clinic is required." }),
});

export type UpdateDentistProfile = z.infer<typeof UpdateDentistProfileSchema>;

export type DentistProfileFormResult = {
  errors?: ZodIssue[];
  message?: string;
};

export const DentistInfoSchema = DentistSchema.pick({
  fullName: true,
  specialties: true,
  race: true,
}).extend({
  _id: z.string(),
  clinics: z.array(ClinicSchema),
  rating: z.number().nullable(),
});

export type DentistInfo = z.infer<typeof DentistInfoSchema>;

export const AdminSchema = GenericPersonSchema;

export type Admin = z.infer<typeof AdminSchema>;

export type DbAdmin = Omit<Admin, "_id" | "userId"> & {
  userId: ObjectId;
};

export const AdminProfileSchema = AdminSchema.omit({
  _id: true,
  userId: true,
});

export type AdminProfile = z.infer<typeof AdminProfileSchema>;

export const ScheduleSchema = z.object({
  _id: z.string(),
  dentistId: z.string().nonempty({ message: "Dentist id is required." }),
  clinicId: z.string().nonempty({ message: "Clinic id is required." }),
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

export type DbSchedule = Omit<Schedule, "_id" | "dentistId" | "clinicId"> & {
  dentistId: ObjectId;
  clinicId: ObjectId;
};

export const ScheduleInfoSchema = ScheduleSchema.omit({
  dentistId: true,
  clinicId: true,
}).extend({
  clinic: ClinicSchema,
});

export type ScheduleInfo = z.infer<typeof ScheduleInfoSchema>;

export const NewScheduleSchema = ScheduleSchema.omit({
  _id: true,
  dentistId: true,
});

export type NewSchedule = z.infer<typeof NewScheduleSchema>;

export const EditScheduleSchema = ScheduleSchema.omit({
  dentistId: true,
});

export type EditSchedule = z.infer<typeof EditScheduleSchema>;

export const AppointmentSchema = z.object({
  _id: z.string(),
  userId: z.string().nonempty({ message: "User id is required." }),
  dentistId: z.string().nonempty({ message: "Dentist id is required." }),
  clinicId: z.string().nonempty({ message: "Clinic id is required." }),
  date: z.string().nonempty({ message: "Date is required." }).date(),
  startTime: z
    .string()
    .nonempty({ message: "Start time is required." })
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, {
      message: "Time must be a valid time.",
    }),
  endTime: z
    .string()
    .nonempty({ message: "End time is required." })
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
  rating: z
    .number()
    .int()
    .min(0, { message: "Rating must be between 0 and 5." })
    .max(5, { message: "Rating must be between 0 and 5." })
    .optional(),
  review: z.string().optional(),
});

export type Appointment = z.infer<typeof AppointmentSchema>;

export type DbAppointment = Omit<
  Appointment,
  "_id" | "userId" | "dentistId" | "clinicId"
> & {
  userId: ObjectId;
  dentistId: ObjectId;
  clinicId: ObjectId;
};

export const AppointmentInfoSchema = AppointmentSchema.omit({
  userId: true,
  dentistId: true,
  clinicId: true,
  payment: true,
}).extend({
  clinic: z.string(),
  dentist: z.string(),
  patient: z.string(),
});

export type AppointmentInfo = z.infer<typeof AppointmentInfoSchema>;

export const NewAppointmentSchema = AppointmentSchema.omit({
  _id: true,
  userId: true,
  rating: true,
  review: true,
})
  .refine((appointment) => appointment.startTime < appointment.endTime, {
    message: "Start time must be before end time.",
  })
  .refine(
    (appointment) =>
      new Date(`${appointment.date}T${appointment.startTime}`) >
      new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
      ),
    { message: "Appointment must be in the future." },
  );

export type NewAppointment = z.infer<typeof NewAppointmentSchema>;

export const ReviewAppointmentSchema = AppointmentSchema.pick({
  _id: true,
  review: true,
}).extend({
  rating: z
    .number()
    .int()
    .min(0, { message: "Rating must be between 0 and 5." })
    .max(5, { message: "Rating must be between 0 and 5." }),
});

export type ReviewAppointment = z.infer<typeof ReviewAppointmentSchema>;

export const MeetSchema = z.object({
  _id: z.string(),
  patientId: z.string().nonempty({ message: "Patient id is required." }),
  dentistId: z.string().nonempty({ message: "Dentist id is required." }),
  appointmentId: z
    .string()
    .nonempty({ message: "Appointment id is required." }),
  startTime: z.number(),
  endTime: z.number().optional(),
  status: z
    .string()
    .regex(/^(ongoing|completed|cancelled)$/, { message: "Invalid status." }),
  notes: z.string().optional(),
  prescription: z.string().optional(),
  chat: z
    .array(
      z.object({
        sender: z
          .string()
          .regex(/^(patient|dentist)$/, { message: "Invalid sender." }),
        message: z.string().nonempty({ message: "Message is required." }),
        timestamp: z.number(),
      }),
    )
    .optional(),
});

export type Meet = z.infer<typeof MeetSchema>;

export type DbMeet = Omit<
  Meet,
  "_id" | "patientId" | "dentistId" | "appointmentId"
> & {
  patientId: ObjectId;
  dentistId: ObjectId;
  appointmentId: ObjectId;
};

export const GotoMeetSchema = MeetSchema.pick({
  appointmentId: true,
});

export type GotoMeet = z.infer<typeof GotoMeetSchema>;

export const MeetInfoSchema = MeetSchema.omit({
  _id: true,
  patientId: true,
  dentistId: true,
  appointmentId: true,
}).extend({ _id: z.string() });

export type MeetInfo = z.infer<typeof MeetInfoSchema>;
