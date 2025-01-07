import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";
import ScheduleCard from "@/app/ui/schedule-card";
import { deleteSchedule } from "@/app/actions/schedule";
import {
  vi,
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterEach,
} from "vitest";
import { ScheduleInfo } from "@/app/lib/definitions";

vi.mock("@/app/actions/schedule", () => ({
  deleteSchedule: vi.fn(),
}));

describe("ScheduleCard Component", () => {
  beforeAll(() => {
    Object.defineProperty(window, "location", {
      writable: true,
      value: { assign: vi.fn(), reload: vi.fn() },
    });
  });

  beforeEach(() => {
    cleanup();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  const schedule: ScheduleInfo = {
    _id: "123",
    clinic: {
      _id: "456",
      name: "Healthy Smile Clinic",
      address: {
        line1: "1234 Main St",
        city: "Springfield",
        state: "IL",
        country: "sudan",
      },
      phoneNumber: {
        number: "1234567890",
      },
    },
    days: {
      sunday: false,
      monday: true,
      tuesday: false,
      wednesday: true,
      thursday: false,
      friday: true,
      saturday: false,
    },
    hours: [
      { start: "09:00", end: "12:00" } as { start: string; end: string },
      { start: "14:00", end: "18:00" },
    ],
  };

  it("renders the schedule details correctly", () => {
    render(<ScheduleCard schedule={schedule} />);

    expect(screen.getByText("Healthy Smile Clinic")).toBeInTheDocument();
    expect(screen.getByText("monday")).toBeInTheDocument();
    expect(screen.getByText("wednesday")).toBeInTheDocument();
    expect(screen.getByText("friday")).toBeInTheDocument();
    expect(screen.getByText("09:00 - 12:00")).toBeInTheDocument();
    expect(screen.getByText("14:00 - 18:00")).toBeInTheDocument();
  });

  it("calls deleteSchedule when 'Delete' button is clicked", async () => {
    render(<ScheduleCard schedule={schedule} />);

    fireEvent.click(screen.getByText("Delete"));

    await waitFor(() => {
      expect(deleteSchedule).toHaveBeenCalledWith(schedule._id);
    });

    expect(window.location.reload).toHaveBeenCalled();
  });

  it("navigates to the edit page when 'Edit' button is clicked", () => {
    render(<ScheduleCard schedule={schedule} />);

    fireEvent.click(screen.getByText("Edit"));

    expect(window.location.assign).toHaveBeenCalledWith(
      `/dentist/schedules/${schedule._id}`,
    );
  });
});
