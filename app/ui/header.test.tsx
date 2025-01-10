import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi, Mock, beforeEach } from "vitest";
import Header from "@/app/ui/header";
import { verifySession } from "@/app/lib/session";

// Mock Next.js Image component
vi.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}));

// Mock the verifySession function
vi.mock("@/app/lib/session", () => ({
  verifySession: vi.fn(),
}));

// Mock the logout function
vi.mock("@/app/actions/auth", () => ({
  logout: vi.fn(),
}));

// Mock Icon component
vi.mock("@/app/components/Icon", () => ({
  __esModule: true,
  default: ({ icon, className }: { icon: string[]; className: string }) => (
    <span className={className}>{icon.join(" ")}</span>
  ),
}));

describe("Header Component", () => {
  beforeEach(() => {
    cleanup();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders correctly for unauthenticated users", async () => {
    (verifySession as Mock).mockResolvedValue({ isAuth: false });

    render(await Header());

    await waitFor(() => {
      expect(screen.getByText("Login")).toBeInTheDocument();
      expect(screen.getByText("Signup")).toBeInTheDocument();
      expect(screen.queryByText("Dashboard")).toBeNull();
      expect(screen.queryByText("Logout")).toBeNull();
    });
  });

  it("renders correctly for authenticated users", async () => {
    (verifySession as Mock).mockResolvedValue({ isAuth: true });

    render(await Header());

    await waitFor(() => {
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Logout")).toBeInTheDocument();
      expect(screen.queryByText("Login")).toBeNull();
      expect(screen.queryByText("Signup")).toBeNull();
    });
  });
});
