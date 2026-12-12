import { test, expect } from "@playwright/test";
test("lobby exposes create and join controls", async ({ page }) => { await page.goto("/"); await expect(page.getByRole("heading", { name: /your office/i })).toBeVisible(); await expect(page.getByRole("button", { name: /create world/i })).toBeVisible(); await expect(page.getByPlaceholder("KODE WORLD")).toBeVisible(); });
