import {
  AppointmentSchema,
  LoginSchema,
  MeetSchema,
  NewAppointmentSchema,
  PatientSchema,
  SignupSchema,
} from "./definitions";
import { describe, expect, it } from "vitest";

describe("SignupSchema", () => {
  const validObject = {
    name: "John",
    email: "john@gmail.com",
    password: "Password123#",
    role: "patient",
  };

  it("should validate a valid sign up", () => {
    const result = SignupSchema.safeParse(validObject);
    expect(result.success).toBe(true);
  });

  it("should not validate with an invalid email", () => {
    const invalidObject = { ...validObject, email: "john" };
    const result = SignupSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.email);
  });

  it("should not validate with an invalid password", () => {
    const invalidObject = { ...validObject, password: "password" };
    const result = SignupSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.password);
  });

  it("should not validate with an invalid role", () => {
    const invalidObject = { ...validObject, role: "invalid" };
    const result = SignupSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.role);
  });

  it("should not validate with an missing fields", () => {
    const invalidObject = { ...validObject, email: undefined };
    const result = SignupSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.email);
  });

  it("should not validate with for admin signup", () => {
    const invalidObject = { ...validObject, role: "admin" };
    const result = SignupSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.role);
  });
});

describe("LoginSchema", () => {
  const validObject = {
    email: "john@gmail.com",
    password: "Password123#",
  };

  it("should validate a valid object", () => {
    const result = LoginSchema.safeParse(validObject);
    expect(result.success).toBe(true);
  });

  it("should not validate an object with invalid email", () => {
    const invalidObject = { ...validObject, email: "john" };
    const result = LoginSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.email);
  });

  it("should not validate an object with invalid password", () => {
    const invalidObject = { ...validObject, password: "password" };
    const result = LoginSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.password);
  });

  it("should not validate an object with missing fields", () => {
    const invalidObject = { ...validObject, email: undefined };
    const result = LoginSchema.safeParse(invalidObject);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.email);
  });
});

describe("PatientSchema", () => {
  const validPatient = {
    _id: "54321",
    userId: "12345",
    fullName: "John Doe",
    dob: "1990-01-01",
    address: {
      line1: "123 Main St",
      city: "Metropolis",
      state: "NY",
      country: "USA",
    },
    phoneNumbers: [{ number: "+1234567890" }],
    race: "American",
    medicalConditions: [{ condition: "Hypertension", notes: "Monitor BP" }],
  };

  it("should validate a valid patient profile", () => {
    const result = PatientSchema.safeParse(validPatient);
    expect(result.success).toBe(true);
  });

  it("should fail if address is missing fields", () => {
    const invalidPatient = {
      ...validPatient,
      address: { line1: "123 Main St" },
    };
    const result = PatientSchema.safeParse(invalidPatient);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.address);
  });

  it("should fail if no phone numbers are provided", () => {
    const invalidPatient = { ...validPatient, phoneNumbers: [] };
    const result = PatientSchema.safeParse(invalidPatient);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.phoneNumbers);
  });
});

describe("AppointmentSchema", () => {
  const validAppointment = {
    _id: "a123",
    userId: "u123",
    dentistId: "d123",
    clinicId: "c123",
    date: "3000-01-01",
    startTime: "14:30",
    endTime: "15:30",
    payment: { cash: true, card: false, insurance: false },
  };

  it("should validate a valid appointment", () => {
    const result = AppointmentSchema.safeParse(validAppointment);
    expect(result.success).toBe(true);
  });

  it("should fail if none of the payment methods are selected", () => {
    const invalidAppointment = {
      ...validAppointment,
      payment: { cash: false, card: false, insurance: false },
    };
    const result = AppointmentSchema.safeParse(invalidAppointment);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.payment);
  });
});

describe("NewAppointmentSchema", () => {
  const validNewAppointment = {
    _id: "a123",
    userId: "u123",
    dentistId: "d123",
    clinicId: "c123",
    date: "3000-01-01",
    startTime: "14:30",
    endTime: "15:30",
    payment: { cash: true, card: false, insurance: false },
  };

  it("should fail for past dates", () => {
    const invalidNewAppointment = {
      ...validNewAppointment,
      date: "2000-01-01",
    };
    const result = NewAppointmentSchema.safeParse(invalidNewAppointment);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.date);
  });
});

describe("MeetSchema", () => {
  const validMeet = {
    _id: "m123",
    patientId: "p123",
    dentistId: "d123",
    appointmentId: "a123",
    startTime: Date.now(),
    status: "ongoing",
    notes: "Discussion on treatment",
  };

  it("should validate a valid meet object", () => {
    const result = MeetSchema.safeParse(validMeet);
    expect(result.success).toBe(true);
  });

  it("should fail for invalid status", () => {
    const invalidMeet = { ...validMeet, status: "invalidStatus" };
    const result = MeetSchema.safeParse(invalidMeet);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.status);
  });

  it("should fail if startTime is missing", () => {
    const invalidMeet = { ...validMeet, startTime: undefined };
    const result = MeetSchema.safeParse(invalidMeet);
    expect(result.success).toBe(false);
    expect(result.error?.formErrors.fieldErrors.startTime);
  });
});
