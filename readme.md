# FILMBOOTH (thephotobooth.in) — Automated E2E, Privacy & Cross-Device QA Suite

Automated end-to-end test suite and manual QA documentation for FILMBOOTH—a live, client-side web photobooth serving 10,000+ monthly active users.

Tech Stack

• Automation Framework: Playwright (JavaScript / Node.js)
• Browser & Media Emulation: Chromium Fake Media Streams (--use-fake-device-for-media-stream), Mobile Viewports (Pixel 7 Android & iPhone 13 iOS)
• CI/CD: GitHub Actions (automated test execution on push & pull requests)
• Manual QA Artifacts: Structured Test Cases (TC-01–TC-15) & Defect Reports (BUG-01–BUG-02)

Automated Test Coverage (tests/filmbooth.spec.js)

1. End-to-End Capture, Filter & Strip Download Flow: Uses headless fake-webcam stream injection to complete the 4-shot countdown, apply ISO 400 Portra film grading and custom typography, trigger SIGN & PRINT, and assert that the downloaded .png file exists and exceeds 10 KB.
2. 100% Client-Side Privacy Verification: Intercepts outgoing browser network traffic (page.on('request')) throughout the booth session to verify 0 image payload POST requests leave the client browser.
3. Cross-Device Responsive Smoke Suite: Validates hero CTAs, layout integrity, and booth initialization across Desktop Chrome, Pixel 7 (Android), and iPhone 13 (iOS) viewports.

Repository Structure

Show Code
Download diagram SVG

Run Locally

bash
# 1. Install dependencies & Playwright browsers
npm install
npx playwright install --with-deps chromium

# 2. Run the full suite on Desktop Chrome
npx playwright test --project=chromium

# 3. Run cross-device smoke tests (Desktop, Android, iPhone)
npx playwright test -g "3. Verify mobile"
Use code with caution.