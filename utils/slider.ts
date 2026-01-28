import { Page, Locator, expect } from '@playwright/test';

export async function dragSliderToValue(
  page: Page,
  slider: Locator,
  targetValue: number,
  maxValue = 100,
  tolerance = 3   
) {
  await expect(slider).toBeVisible();

  const box = await slider.boundingBox();
  if (!box) throw new Error('Slider bounding box not found');

  const currentValue = Number(await slider.getAttribute('aria-valuenow'));
  const pixelsPerUnit = box.width / maxValue;
  const delta = targetValue - currentValue;
  const moveBy = delta * pixelsPerUnit;

 
  await slider.scrollIntoViewIfNeeded();

 
  await page.mouse.move(
    box.x + box.width / 2,
    box.y + box.height / 2
  );
  await page.mouse.down();
  await page.mouse.move(
    box.x + box.width / 2 + moveBy,
    box.y + box.height / 2,
    { steps: 15 }
  );
  await page.mouse.up();

 
  await expect.poll(
    async () => Number(await slider.getAttribute('aria-valuenow')),
    { timeout: 10000 }
  ).toBeGreaterThanOrEqual(targetValue - tolerance);
}
