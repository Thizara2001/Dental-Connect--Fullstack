import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";
import AppointmentCard from "@/app/ui/appointment-card";
import { gotoMeet } from "@/app/actions/meet";
import { cancelAppointment } from "@/app/actions/appointment";
import { vi, describe, it, expect, Mock, beforeEach, afterEach } from "vitest";
import { toLocalISOString } from "@/app/lib/utils";

vi.mock("@/app/actions/meet", () => ({
  gotoMeet: vi.fn(),
}));

vi.mock("@/app/actions/appointment", () => ({
  cancelAppointment: vi.fn(),
}));

describe("AppointmentCard Component", () => {
  beforeEach(() => {
    cleanup();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  const appointment = {
    _id: "123",
    date: "3000-01-10",
    startTime: "10:00",
    endTime: "11:00",
    dentist: "Dr. Smith",
    patient: "John Doe",
    clinic: "Smile Clinic",
    reason: "Routine Checkup",
  };

  it("renders correctly for a patient with future appointment", () => {
    render(<AppointmentCard appointment={appointment} role="patient" />);

    expect(screen.getByText("Dr. Smith")).toBeInTheDocument();
    expect(screen.getByText("3000-01-10")).toBeInTheDocument();
    expect(screen.getByText("10:00")).toBeInTheDocument();
    expect(screen.getByText("11:00")).toBeInTheDocument();
    expect(screen.getByText("Routine Checkup")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("renders correctly for a dentist with current appointment", () => {
    const currentAppointment = {
      ...appointment,
      date: toLocalISOString(
        new Date(
          new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
        ),
      ).split("T")[0],
      startTime: new Date().toISOString().split("T")[1].slice(0, 5),
      endTime: toLocalISOString(
        new Date(
          new Date(
            new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
          ).getTime() + 3600000,
        ),
      )
        .split("T")[1]
        .slice(0, 5),
    };

    render(<AppointmentCard appointment={currentAppointment} role="dentist" />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Goto Meet")).toBeInTheDocument();
  });

  it("calls gotoMeet when 'Goto Meet' button is clicked", async () => {
    const currentAppointment = {
      ...appointment,
      date: toLocalISOString(
        new Date(
          new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
        ),
      ).split("T")[0],
      startTime: new Date().toISOString().split("T")[1].slice(0, 5),
      endTime: toLocalISOString(
        new Date(
          new Date(
            new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
          ).getTime() + 3600000,
        ),
      )
        .split("T")[1]
        .slice(0, 5),
    };

    render(<AppointmentCard appointment={currentAppointment} role="dentist" />);

    fireEvent.click(screen.getByText("Goto Meet"));

    await waitFor(() => {
      expect(gotoMeet).toHaveBeenCalledWith({
        appointmentId: currentAppointment._id,
      });
    });
  });

  it("calls cancelAppointment when 'Cancel' button is clicked", async () => {
    render(<AppointmentCard appointment={appointment} role="patient" />);

    fireEvent.click(screen.getByText("Cancel"));

    await waitFor(() => {
      expect(cancelAppointment).toHaveBeenCalledWith(appointment._id);
    });
  });

  it("renders review button for past appointments", () => {
    const pastAppointment = {
      ...appointment,
      date: "2024-01-01",
      startTime: "10:00",
      endTime: "11:00",
      rating: 5,
    };

    render(<AppointmentCard appointment={pastAppointment} role="patient" />);

    expect(screen.getByText("View Review")).toBeInTheDocument();
  });

  it("renders no actions if noActions prop is true", () => {
    render(
      <AppointmentCard appointment={appointment} role="patient" noActions />,
    );

    expect(screen.queryByText("Goto Meet")).toBeNull();
    expect(screen.queryByText("Cancel")).toBeNull();
    expect(screen.queryByText("Add Review")).toBeNull();
  });

  it("displays error message when an action fails", async () => {
    (cancelAppointment as Mock).mockRejectedValue(
      new Error("Failed to cancel appointment"),
    );

    render(<AppointmentCard appointment={appointment} role="patient" />);

    fireEvent.click(screen.getByText("Cancel"));

    await waitFor(() => {
      expect(
        screen.getByText("Failed to cancel appointment"),
      ).toBeInTheDocument();
    });
  });
});
