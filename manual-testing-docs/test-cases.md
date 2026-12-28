# FILMBOOTH (`thephotobooth.in`) — Functional & Edge-Case Test Cases

| Test ID | Module | Test Scenario | Pre-Conditions / Test Data | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Landing Page | Verify homepage loads over HTTPS and primary CTA is visible | Valid internet connection; Desktop/Mobile browser | Page loads cleanly over HTTPS with zero console errors; `"START THE BOOTH"` button is visible and clickable. | Pass |
| **TC-02** | Camera / WebRTC | Verify webcam initializes when user grants camera permission | Browser camera permission = `Allow` | Live webcam stream renders inside the booth viewfinder without lag or black screen. | Pass |
| **TC-03** | Camera / WebRTC (Negative) | Verify app behavior when user denies/blocks webcam permission | Browser camera permission = `Block` | App handles permission denial gracefully without crashing or freezing the UI. | Pass |
| **TC-04** | Strip Configuration | Select strip format (`SN-412-CL`) and frame color (`Carbon Black`) | Booth camera screen active | Selected format and Carbon Black frame border update accurately in the booth state. | Pass |
| **TC-05** | Exposure & Timer | Complete 4-shot countdown sequence (`EXP 01/04` to `04/04`) | Camera active; `Confirm Selection` clicked | Countdown runs smoothly for all 4 frames, displays `"WINDING..."`, and transitions to the customization studio. | Pass |
| **TC-06** | Film Filters | Apply vintage film stock (`ISO 400 Portra Warm "Vintage`) | Post-capture studio screen active | Warm vintage color grading renders cleanly across all 4 captured frames on the HTML5 Canvas. | Pass |
| **TC-07** | Custom Caption | Enter standard text caption and select `White Ink` | Input: `"Shubham Pochhali - 2026"` | Caption renders legibly in crisp white typography at the bottom margin of the photo strip. | Pass |
| **TC-08** | Custom Caption (Boundary) | Enter maximum-length string and Unicode emojis in caption box | Input: 60+ chars + emojis (`📸✨🎉`) | Text wraps or truncates cleanly within strip margins without overflowing outside the PNG boundary. | Pass |
| **TC-09** | Custom Caption (Negative) | Submit blank caption field (`""`) and click `SIGN & PRINT` | Empty caption textbox | Strip generates cleanly with default/empty footer space and zero layout shift. | Pass |
| **TC-10** | Export & Download | Click `SIGN & PRINT` followed by `DOWNLOAD STRIP` | Customized photo strip ready | Browser downloads a valid, non-empty `.png` image file (`> 10 KB`) with intact resolution. | Pass |
| **TC-11** | Privacy & Network | Audit network traffic during full capture-to-download session | Chrome DevTools Network tab open | `0` HTTP `POST` requests containing image blobs or user media leave the browser (100% client-side processing). | Pass |
| **TC-12** | Cross-Browser (iOS) | Run end-to-end capture and download on mobile Safari viewport | Device: iPhone 13 (`390x844`) | Responsive layout fits screen without horizontal scrolling; `playsinline` video stream works properly. | Pass |
| **TC-13** | Cross-Browser (Android) | Run end-to-end capture and download on mobile Chrome viewport | Device: Pixel 7 (`412x915`) | All buttons remain accessible with proper touch spacing; PNG downloads cleanly to device storage. | Pass |
| **TC-14** | Navigation | Verify header navigation links (`How it works`, `Our Story`, `Home`) | User on landing page | Each navigation link routes or scrolls smoothly to its target section without broken links. | Pass |
| **TC-15** | Stability / Edge | Rapid double-click on `SIGN & PRINT` button | Post-capture studio screen | Debounced action prevents duplicate canvas renders or UI state corruption. | Pass |
