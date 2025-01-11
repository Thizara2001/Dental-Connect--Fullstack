import { describe, expect, it } from "vitest";
import { toLocalISOString } from "@/app/lib/utils";

describe("toLocalISOString", () => {
  it("should return a valid ISO string", () => {
    const date = new Date();
    const result = toLocalISOString(date);

    expect(result).match(
      new RegExp(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}$/),
    );
  });

  it("should not change the timezone", () => {
    const dateUTC = new Date("2022-01-01T10:00:00Z");
    const dateLocal = new Date(
      dateUTC.toLocaleString("en-US", { timeZone: "Asia/Colombo" }),
    );

    expect(toLocalISOString(dateLocal)).not.toBe(dateLocal.toISOString());
  });
});
