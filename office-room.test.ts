import { describe, expect, it } from "vitest";
import { makeWorldCode } from "./world-code.js";
describe("world code generation", () => {
  it("creates six uppercase safe characters", () => { const code = makeWorldCode(); expect(code).toMatch(/^[A-Z0-9]{6}$/); expect(code).not.toMatch(/[IO01]/); });
});
