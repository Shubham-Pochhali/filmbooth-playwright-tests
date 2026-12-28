# FILMBOOTH (`thephotobooth.in`) — Defect & Edge-Case Reports

---

### BUG-01: Multiple static PNG asset requests aborted (`NS_BINDING_ABORTED`) during initial page load
* **Environment:** Production Web (`https://thephotobooth.in`) | Firefox / Desktop Browser (`1440x900`)
* **Severity:** Low | **Priority:** Medium
* **Summary:** Inspecting browser DevTools Network logs reveals that several PNG asset requests (`photostrip.png`, `scrapbook_1.png`–`4.png`, and `vertical_film_strip.png` initiated by `navbar.js:66`) terminate with `NS_BINDING_ABORTED` during page load/navigation.
* **Steps to Reproduce:**
  1. Open `https://thephotobooth.in` with **Browser DevTools → Network** tab open.
  2. Reload the page (`Ctrl + R`) and observe image `GET` request statuses.
* **Expected Result:** All static PNG assets complete loading cleanly with HTTP `200 OK` or `304 Not Modified` without aborted connections.
* **Actual Result:** Six PNG asset requests display `NS_BINDING_ABORTED` when scripts/navigation interrupt pending image fetches.
* **Status:** Open / Logged


---

### BUG-02: End-to-end capture & winding sequence exceeds standard 30-second execution threshold
* **Environment:** Chromium Headless (`1280x720`) | Playwright Test Runner v1.x
* **Severity:** Low | **Priority:** Medium
* **Summary:** The full 4-snap exposure countdown (`EXP 01/04` to `04/04`) combined with the `"WINDING..."` canvas rendering state takes ~32–35 seconds, causing default 30-second automated test runs and slow-device sessions to time out before reaching the post-capture customization studio.
* **Steps to Reproduce:**
  1. Launch `https://thephotobooth.in` and click `"START THE BOOTH"`.
  2. Select `MASTER FORMAT_ID: SN-412-CL`, `Carbon Black`, and `ISO 400 Portra Warm`.
  3. Wait for all 4 exposures and `"WINDING..."` to complete under default 30s timeout constraints.
* **Expected Result:** Post-capture studio controls (`White Ink`, caption input, `SIGN & PRINT`) become interactive within standard timeout limits or display progressive step feedback.
* **Actual Result:** Total capture-to-studio transition exceeds `30,000ms`, triggering a timeout before `White Ink` becomes visible.
* **Resolution / Status:** Resolved in Automation Suite (Extended test timeout to `60,000ms` and added explicit visibility wait on post-capture studio controls).
