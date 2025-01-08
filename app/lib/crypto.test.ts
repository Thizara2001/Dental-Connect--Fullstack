import { describe, it, expect, vi } from "vitest";
import { hashPassword, comparePassword } from "./crypto";

vi.mock("@/config", () => ({
  default: {
    MEET_SECRET: "mock_secret",
  },
}));

describe("crypto library", () => {
  describe("hashPassword", () => {
    it("should hash the password", async () => {
      const password = "password123";

      const result = await hashPassword(password);

      expect(result).not.toBe(password);
    });
  });

  describe("comparePassword", () => {
    it("should return true if the password is correct", async () => {
      const password = "password123";

      const hash = await hashPassword(password);

      const result = await comparePassword(password, hash);

      expect(result).toBe(true);
    });

    it("should return false if the password is incorrect", async () => {
      const password = "password123";

      const hash = await hashPassword(password);

      const result = await comparePassword("wrongpassword", hash);

      expect(result).toBe(false);
    });
  });
});
