import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const AUDIT_DIR = path.join(ROOT, 'playwright-audit');
const PORT = 3099;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server at ${url} did not respond within ${timeoutMs}ms`);
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    return await chromium.launch({ headless: true, executablePath: chromePath });
  }
}

async function scrollToY(page, y) {
  await page.evaluate((targetY) => window.scrollTo({ top: targetY, behavior: 'instant' }), y);
  await page.waitForTimeout(420);
}

async function main() {
  await fs.mkdir(AUDIT_DIR, { recursive: true });

  const nextBin = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let serverLogs = '';
  server.stdout.on('data', (d) => (serverLogs += d.toString()));
  server.stderr.on('data', (d) => (serverLogs += d.toString()));

  const browser = await launchBrowser();

  try {
    await waitForServer(BASE_URL);
    console.log('[OK] Next.js production server listening at', BASE_URL);

    /* ==================== DESKTOP AUDIT (1440x900) ==================== */
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedLocalRequests = [];
    const failedExternalRequests = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      const status = res.status();
      if (status >= 400) {
        const u = res.url();
        if (u.startsWith(BASE_URL)) failedLocalRequests.push(`${status} ${u}`);
        else failedExternalRequests.push(`${status} ${u}`);
      }
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => !document.getElementById('opening-loader'), { timeout: 10000 });
    await page.waitForTimeout(900);

    // Check fonts & initial prelude
    const fontCheck = await page.evaluate(async () => {
      await document.fonts.ready;
      const families = [...document.fonts].map((f) => `${f.family}:${f.weight}:${f.status}`);
      const h1 = document.querySelector('h1');
      const cs = h1 ? getComputedStyle(h1) : null;
      return {
        fontStatus: document.fonts.status,
        loadedCount: [...document.fonts].filter((f) => f.status === 'loaded').length,
        hasInter: families.some((f) => f.toLowerCase().includes('inter') && f.endsWith(':loaded')),
        h1FontFamily: cs?.fontFamily,
        h1FontSize: cs?.fontSize,
        bodyBg: getComputedStyle(document.body).backgroundColor,
      };
    });
    console.log('[FONT]', JSON.stringify(fontCheck));
    if (!fontCheck.hasInter) throw new Error('Inter font failed to load in document.fonts');

    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-01-prelude.png') });

    const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    console.log('[SCROLL HEIGHT]', totalHeight, 'px');

    // Capture exact chapter anchors + mid-pin offsets so every chapter is inspected
    const scrollToEl = async (id, offsetPx = 0) => {
      await page.evaluate(
        ({ targetId, off }) => {
          const el = document.getElementById(targetId);
          if (!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY + off;
          window.scrollTo({ top, behavior: 'instant' });
        },
        { targetId: id, off: offsetPx }
      );
      await page.waitForTimeout(480);
    };

    await scrollToEl('prelude', 480);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-02-prelude-pin.png') });

    await scrollToEl('iphone', 700);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-03-iphone-duo-open.png') });

    await scrollToEl('iphone', 3800);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-04-iphone-pro-macro.png') });

    await scrollToEl('mac', 950);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-05-mac-neo.png') });

    await scrollToEl('mac', 3200);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-06-mac-air-rail.png') });

    await scrollToEl('mac', 6000);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-07-mac-pro-imac.png') });

    // Verify HLS video mounts when active near #mac
    const activeHlsCount = await page.evaluate(() => document.querySelectorAll('video').length);
    console.log('[ACTIVE VIEWPORT VIDEOS]', activeHlsCount);
    if (activeHlsCount === 0) {
      throw new Error('Expected AppleHlsVideo to mount <video> element inside active Mac viewport');
    }

    await scrollToEl('ipad', 600);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-08-ipad-pro.png') });

    await scrollToEl('watch', 1900);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-09-watch-ultra.png') });

    await scrollToEl('airpods', 900);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-10-airpods.png') });

    await scrollToEl('vision', 400);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-11-vision-pro.png') });

    await scrollToEl('ecosystem', 1400);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-12-ecosystem.png') });

    // Jump directly via Chapter HUD / anchors to verify Archive and Epilogue
    await page.evaluate(() => document.getElementById('archive')?.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-13-archive.png') });

    await page.evaluate(() => document.getElementById('epilogue')?.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(550);
    const epilogueHud = await page.locator('[data-testid="hud-chapter-num"]').textContent();
    await page.screenshot({ path: path.join(AUDIT_DIR, 'desktop-14-epilogue.png') });

    // Reverse scroll test: scroll upward from Epilogue back toward Prelude & check HUD updates
    const reverseReadings = [];
    for (const ratio of [0.84, 0.58, 0.20, 0.0]) {
      await scrollToY(page, Math.round(totalHeight * ratio));
      const ch = await page.locator('[data-testid="hud-chapter-num"]').textContent();
      reverseReadings.push({ ratio, chapter: ch });
    }
    console.log('[REVERSE SCROLL HUD]', JSON.stringify(reverseReadings));
    if (epilogueHud !== '09' || reverseReadings[reverseReadings.length - 1].chapter !== '00') {
      throw new Error(`Reverse scroll HUD mismatch: epilogue=${epilogueHud}, top=${JSON.stringify(reverseReadings)}`);
    }

    // Smooth FPS check over 40 RAF ticks while scrolling
    const fpsReport = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const deltas = [];
          let last = performance.now();
          let count = 0;
          function step(now) {
            deltas.push(now - last);
            last = now;
            window.scrollBy(0, 45);
            count += 1;
            if (count < 42) requestAnimationFrame(step);
            else {
              const valid = deltas.slice(2);
              const avgMs = valid.reduce((a, b) => a + b, 0) / valid.length;
              resolve({
                avgFrameMs: Number(avgMs.toFixed(2)),
                approxFps: Math.round(1000 / Math.max(1, avgMs)),
                heapMB: performance.memory
                  ? Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1))
                  : null,
              });
            }
          }
          requestAnimationFrame(step);
        })
    );
    console.log('[PERF]', JSON.stringify(fpsReport));

    // Interactive checks: Finish switcher, Archive tabs, Film modal
    await page.evaluate(() => document.getElementById('iphone')?.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.getByRole('radio', { name: 'Glacier' }).click();
    const glacierSrc = await page.locator('img[alt*="Glacier finish"]').getAttribute('src');
    if (!glacierSrc?.includes('18pro-finish-glacier.webp')) {
      throw new Error(`Finish switcher did not update to Glacier: ${glacierSrc}`);
    }

    await page.evaluate(() => document.getElementById('archive')?.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(450);
    const allCount = await page.locator('#archive article').count();
    await page.getByRole('tab', { name: 'Mac' }).click();
    await page.waitForTimeout(300);
    const macCount = await page.locator('#archive article').count();
    await page.getByRole('tab', { name: 'All' }).click();
    await page.waitForTimeout(300);
    console.log('[ARCHIVE FILTER]', { allCount, macCount });
    if (macCount >= allCount || macCount < 5) {
      throw new Error(`Archive filter check failed: all=${allCount}, mac=${macCount}`);
    }

    // Film modal open & Escape close
    await page.getByRole('button', { name: /Introducing MacBook Neo/i }).click();
    await page.waitForTimeout(350);
    const modalVisible = await page.getByRole('dialog').isVisible();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    const modalClosed = !(await page.getByRole('dialog').isVisible().catch(() => false));
    if (!modalVisible || !modalClosed) {
      throw new Error(`FilmModal failed open/Esc close: visible=${modalVisible}, closed=${modalClosed}`);
    }

    // Asset, SVG, and Video integrity audit across the entire DOM
    // Scroll once to trigger any remaining lazy archive images
    for (let y = 0; y <= totalHeight; y += 900) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(80);
    }
    await page.waitForTimeout(600);

    const domAudit = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('img')].map((img) => ({
        src: img.getAttribute('src') || '',
        alt: img.alt,
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      }));
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0);
      const nonWebpImgs = imgs.filter((i) => !i.src.endsWith('.webp'));

      const largeSvgs = [...document.querySelectorAll('svg')]
        .map((s) => {
          const r = s.getBoundingClientRect();
          return { w: r.width, h: r.height };
        })
        .filter((s) => s.w > 48 || s.h > 48);

      const videos = [...document.querySelectorAll('video')].map((v) => ({
        muted: v.muted,
        readyState: v.readyState,
      }));

      const horizontalOverflow = document.documentElement.scrollWidth > window.innerWidth + 1;

      return {
        imgCount: imgs.length,
        brokenImgs,
        nonWebpImgs,
        largeSvgs,
        videoCount: videos.length,
        unmutedVideos: videos.filter((v) => !v.muted).length,
        horizontalOverflow,
      };
    });
    console.log('[DOM AUDIT]', JSON.stringify(domAudit));

    if (domAudit.brokenImgs.length > 0) {
      throw new Error(`Broken images detected: ${JSON.stringify(domAudit.brokenImgs)}`);
    }
    if (domAudit.nonWebpImgs.length > 0) {
      throw new Error(`Non-WebP images detected: ${JSON.stringify(domAudit.nonWebpImgs)}`);
    }
    if (domAudit.largeSvgs.length > 0) {
      throw new Error(`Large SVG hardware illustrations prohibited: ${JSON.stringify(domAudit.largeSvgs)}`);
    }
    if (domAudit.unmutedVideos > 0) {
      throw new Error('Unmuted autoplay video detected');
    }
    if (domAudit.horizontalOverflow) {
      throw new Error('Desktop horizontal overflow detected');
    }
    if (failedLocalRequests.length > 0) {
      throw new Error(`Failed local HTTP requests: ${JSON.stringify(failedLocalRequests)}`);
    }
    if (pageErrors.length > 0) {
      throw new Error(`Page errors: ${JSON.stringify(pageErrors)}`);
    }
    if (consoleErrors.length > 0) {
      console.warn('[WARN console.error]', JSON.stringify(consoleErrors));
    }
    if (failedExternalRequests.length > 0) {
      console.warn('[WARN external requests]', JSON.stringify(failedExternalRequests));
    }

    await context.close();

    /* ==================== MOBILE AUDIT (390x844) ==================== */
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const mPage = await mobileCtx.newPage();
    await mPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await mPage.waitForFunction(() => !document.getElementById('opening-loader'), { timeout: 10000 });
    await mPage.waitForTimeout(700);
    await mPage.screenshot({ path: path.join(AUDIT_DIR, 'mobile-01-prelude.png') });

    // Mobile drawer interaction
    await mPage.getByRole('button', { name: 'Open chapter menu' }).click();
    await mPage.waitForTimeout(250);
    await mPage.screenshot({ path: path.join(AUDIT_DIR, 'mobile-drawer.png') });
    await mPage.getByRole('button', { name: 'Close navigation menu' }).click();
    await mPage.waitForTimeout(200);

    const mOverflow = await mPage.evaluate(async () => {
      const maxX = [];
      for (const id of ['prelude', 'iphone', 'mac', 'ipad', 'watch', 'airpods', 'vision', 'ecosystem', 'archive', 'epilogue']) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 180));
        if (document.documentElement.scrollWidth > window.innerWidth + 1) {
          maxX.push({ id, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth });
        }
      }
      return maxX;
    });
    if (mOverflow.length > 0) {
      throw new Error(`Mobile horizontal overflow detected: ${JSON.stringify(mOverflow)}`);
    }

    for (const [id, file] of [
      ['iphone', 'mobile-02-iphone.png'],
      ['mac', 'mobile-03-mac.png'],
      ['vision', 'mobile-04-vision.png'],
      ['archive', 'mobile-05-archive.png'],
    ]) {
      await mPage.evaluate((sec) => document.getElementById(sec)?.scrollIntoView({ behavior: 'instant' }), id);
      await mPage.waitForTimeout(400);
      await mPage.screenshot({ path: path.join(AUDIT_DIR, file) });
    }
    await mobileCtx.close();

    /* ==================== REDUCED MOTION AUDIT ==================== */
    const rmCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await rmPage.waitForTimeout(450);
    const rmCheck = await rmPage.evaluate(() => {
      const loaderPresent = Boolean(document.getElementById('opening-loader'));
      const pinSpacers = document.querySelectorAll('.pin-spacer').length;
      const hiddenHeadings = [...document.querySelectorAll('h1, h2')].filter(
        (h) => Number(getComputedStyle(h).opacity) < 0.9
      ).length;
      return { loaderPresent, pinSpacers, hiddenHeadings };
    });
    console.log('[REDUCED MOTION]', JSON.stringify(rmCheck));
    if (rmCheck.loaderPresent || rmCheck.pinSpacers > 0 || rmCheck.hiddenHeadings > 0) {
      throw new Error(`Reduced motion failure: ${JSON.stringify(rmCheck)}`);
    }
    await rmCtx.close();

    console.log('\nALL PLAYWRIGHT AUDITS PASSED!');
  } finally {
    await browser.close();
    try {
      server.kill('SIGKILL');
      server.unref();
    } catch {}
    if (serverLogs.includes('Error:') && !serverLogs.includes('Listening')) {
      console.log('Server logs:\n', serverLogs);
    }
  }
  process.exit(0);
}

main().catch((err) => {
  console.error('\nPLAYWRIGHT AUDIT FAILED:', err);
  process.exit(1);
});
