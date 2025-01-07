"use client";

import React, { createContext, useContext, useState } from "react";
import { Clinic, DentistInfo } from "@/app/lib/definitions";

type AppointmentContextType = {
  dentist: DentistInfo | null;
  setDentist: (dentist: DentistInfo | null) => void;
  clinic: Clinic | null;
  setClinic: (clinic: Clinic | null) => void;
  timeSlot: { date: string; startTime: string; endTime: string } | null;
  setTimeSlot: (
    timeSlot: { date: string; startTime: string; endTime: string } | null,
  ) => void;
  openSlots: { date: string; startTime: string; endTime: string }[];
  setOpenSlots: (
    openSlots: { date: string; startTime: string; endTime: string }[],
  ) => void;
  resetAll: () => void;
};

const AppointmentContext = createContext<AppointmentContextType | undefined>(
  undefined,
);

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [dentist, setDentist] = useState<DentistInfo | null>(null);
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [timeSlot, setTimeSlot] = useState<{
    date: string;
    startTime: string;
    endTime: string;
  } | null>(null);
  const [openSlots, setOpenSlots] = useState<
    { date: string; startTime: string; endTime: string }[]
  >([]);

  const resetAll = () => {
    setDentist(null);
    setClinic(null);
    setTimeSlot(null);
    setOpenSlots([]);
  };

  return (
    <AppointmentContext.Provider
      value={{
        dentist,
        setDentist,
        clinic,
        setClinic,
        timeSlot,
        setTimeSlot,
        openSlots,
        setOpenSlots,
        resetAll,
      }}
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
