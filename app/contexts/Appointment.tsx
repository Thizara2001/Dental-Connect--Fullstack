"use client";

import React, { createContext, useContext, useState } from "react";
import { Clinic, DentistWithId } from "@/app/lib/definitions";

type AppointmentContextType = {
  dentist: DentistWithId | null;
  setDentist: (dentist: DentistWithId | null) => void;
  clinic: Clinic | null;
  setClinic: (clinic: Clinic | null) => void;
  reset: () => void;
};

const AppointmentContext = createContext<AppointmentContextType | undefined>(
  undefined,
);

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [dentist, setDentist] = useState<DentistWithId | null>(null);
  const [clinic, setClinic] = useState<Clinic | null>(null);

  const reset = () => {
    setDentist(null);
    setClinic(null);
  };

  return (
    <AppointmentContext.Provider
      value={{ dentist, setDentist, clinic, setClinic, reset }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointmentContext = (): AppointmentContextType => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error(
      "useAppointmentContext must be used within a AppointmentProvider",
    );
  }
  return context;
};
