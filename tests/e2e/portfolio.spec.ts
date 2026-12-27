import { expect, setConsent, test } from "./fixtures";

for (const [path, heading] of [["./", "Nos réalisations."], ["en/", "Our work."]] as const) {
  test(`portfolio is accessible and playable on ${path}`, async ({ page, request }) => {
    await setConsent(page, "denied");
    await page.goto(path);
    const portfolio = page.locator("#realisations");
    await expect(portfolio.getByRole("heading", { name: heading })).toBeVisible();
    await expect(portfolio.getByRole("heading", { name: "Bellepros Laval 440" })).toBeVisible();
    const video = portfolio.locator("video");
    await expect(video).toHaveAttribute("controls", "");
    await expect(video).toHaveAttribute("preload", "none");
    await expect(video).not.toHaveAttribute("autoplay");
    const poster = await video.getAttribute("poster");
    const source = await video.locator("source").getAttribute("src");
    expect((await request.get(new URL(poster!, page.url()).toString())).status()).toBe(200);
    expect((await request.get(new URL(source!, page.url()).toString())).status()).toBe(200);
    await video.scrollIntoViewIfNeeded();
    await video.evaluate((node: HTMLVideoElement) => { node.load(); });
    await expect.poll(() => video.evaluate((node: HTMLVideoElement) => node.duration), { timeout: 12_000 }).toBeCloseTo(34, 0);
  });
}
