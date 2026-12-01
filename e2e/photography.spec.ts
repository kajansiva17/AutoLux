import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const photos: Record<string, { file: string }[]> = JSON.parse(
  readFileSync(new URL("../src/data/vehicle-photos.json", import.meta.url), "utf8"),
);

test("serves local vehicle photographs and switches to the rear photo", async ({
  page,
  request,
}) => {
  const base = new URL(
    process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:4173/",
  );
  for (const photo of Object.values(photos).flat()) {
    const response = await request.get(
      new URL(`images/vehicles/${photo.file}`, base).href,
    );
    expect(response.ok(), photo.file).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/jpeg");
  }

  await page.goto(new URL("#/vehicles/bmw-m4-competition", base).href);
  const image = page.locator(".detail-art img");
  await expect(image).toHaveJSProperty("complete", true);
  await expect
    .poll(() =>
      image.evaluate((element: HTMLImageElement) => element.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(image).toHaveAttribute("src", /bmw-m4-rear\.jpg$/);
  await expect(page.locator("figcaption")).toContainText("Rear view");
});
