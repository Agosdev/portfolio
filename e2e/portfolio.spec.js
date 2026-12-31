const { test, expect } = require("@playwright/test");
for (const [width, height] of [
  [1440, 900],
  [1280, 800],
  [375, 812],
  [320, 720],
]) {
  test.describe(String(width), () => {
    const mobile = width < 600;
    test.use({
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: "reduce",
    });
    test("published folder, accessible controls, captures", async ({
      page,
    }) => {
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("response", (r) => {
        if ((!r.ok() && r.status() !== 304) || !r.url().includes("/portfolio/"))
          errors.push(r.url());
      });
      await page.goto("./");
      for (const img of await page.locator("article img").all()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate((i) => i.decode());
      }
      await page.evaluate(() => scrollTo(0, 0));

      const slider = page.getByRole("slider");
      await expect(page.locator("article")).toHaveCount(3);
      for (const id of ["signal", "ritmia", "acordia"]) {
        const article = page.locator("#" + id);
        const url = "https://agosdev.github.io/" + id + "/";
        await expect(article.locator(".actions a").first()).toHaveAttribute(
          "href",
          url,
        );
        await expect(article.locator(".frame")).toHaveAttribute("href", url);
      }
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("#signal aside")).toContainText(
        "simulated data",
      );
      await expect(page.locator("#contact a").first()).toHaveAttribute(
        "href",
        "https://github.com/Agosdev",
      );
      for (const link of await page
        .locator('details a[href^="assets"]')
        .all()) {
        const resp = await page.request.get(await link.getAttribute("href"));
        expect(resp.status()).toBe(200);
      }
      await slider.focus();
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowLeft");
      expect(
        await slider.evaluate((n) => getComputedStyle(n).outlineStyle),
      ).not.toBe("none");
      await page.keyboard.press("ArrowRight");
      await expect(page.locator("output")).toHaveText("073°");
      await page.keyboard.press("End");
      await expect(page.locator("output")).toHaveText("360°");
      await page.keyboard.press("Home");
      await expect(page.locator("output")).toHaveText("000°");
      if (mobile) {
        const b = await slider.boundingBox();
        await page.touchscreen.tap(b.x + b.width * 0.7, b.y + b.height / 2);
        await expect(slider).not.toHaveValue("0");
        await expect(page.locator("output")).not.toHaveText("000°");
      }
      expect(
        await page.evaluate(
          () => getComputedStyle(document.documentElement).scrollBehavior,
        ),
      ).toBe("auto");
      await page.locator(".jump").click();
      await expect(page).toHaveURL(/portfolio\/#work$/);
      await expect(page.locator("#signal .actions a")).toHaveCount(3);
      for (const s of await page.locator("summary").all()) {
        await s.focus();
        await page.keyboard.press("Enter");
      }
      await expect(page.locator("details[open]")).toHaveCount(3);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await page.getByRole("link", { name: "About", exact: true }).click();
      await expect(page).toHaveURL(/portfolio\/#about$/);
      await page.getByRole("link", { name: "Contact", exact: true }).click();
      await page.reload();
      await expect(page.locator("#contact")).toBeInViewport();
      await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
      for (const s of await page.locator("summary").all())
        await s.evaluate((n) => (n.parentElement.open = true));
      expect(
        await page.evaluate(async () =>
          (await axe.run()).violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.target),
          ]),
        ),
      ).toEqual([]);
      expect(errors).toEqual([]);
    });
  });
}
test("render count under burst and idle", async ({ page }) => {
  await page.addInitScript(() => {
    window.draws = 0;
    const proto = CanvasRenderingContext2D.prototype;
    const original = proto.clearRect;
    proto.clearRect = function (...args) {
      window.draws++;
      return original.apply(this, args);
    };
  });
  await page.goto("./");
  const stats = await page.evaluate(async () => {
    const slider = document.querySelector("input");
    const frame = () => new Promise((r) => requestAnimationFrame(r));
    const start = window.draws;
    for (let i = 0; i < 360; i++) {
      slider.value = i;
      slider.dispatchEvent(new Event("input"));
    }
    await frame();
    const burst = window.draws - start,
      last = document.querySelector("output").value;
    for (let i = 0; i < 12; i++) await frame();
    return { burst, last, idle: window.draws - start - burst };
  });

  expect(stats).toEqual({ burst: 1, last: "359°", idle: 0 });
});
test("published links and project entry points", async ({ page, request }) => {
  test.skip(
    process.env.CHECK_LIVE !== "1",
    "Checks external hosts only after publication",
  );
  test.setTimeout(120000);
  await page.goto("./");
  const links = await page
    .locator('a[href^="https:"]')
    .evaluateAll((nodes) => [...new Set(nodes.map((a) => a.href))]);
  for (const link of links) {
    const response = await request.get(link);
    expect(response.status(), link).toBe(200);
  }
  for (const id of ["signal", "ritmia", "acordia"]) {
    await page.goto("./");
    await page
      .locator("#" + id + " .actions a")
      .first()
      .click();
    await expect(page).toHaveURL(
      new RegExp("^https://agosdev\\.github\\.io/" + id + "/"),
    );
    await expect(page.locator("body")).toContainText(new RegExp(id, "i"));
  }
});
