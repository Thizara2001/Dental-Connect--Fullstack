import { cleanup, render, screen } from "@testing-library/react";
import Footer from "@/app/ui/footer"; // Adjust the import path based on your file structure
import { beforeEach, describe, expect, it } from "vitest";

describe("Footer Component", () => {
  beforeEach(() => {
    cleanup();
  });

  it("renders the footer correctly", async () => {
    render(await Footer());

    expect(screen.getByText("Dental Connect © 2025")).toBeInTheDocument();
  });
});
