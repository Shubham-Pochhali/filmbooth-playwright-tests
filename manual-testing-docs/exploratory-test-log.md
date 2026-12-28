# FILMBOOTH (`thephotobooth.in`) — Exploratory & Edge-Case Verification Log

**Tester:** Shubham Pochhali  
**Environment:** Desktop Chrome, Mobile Chrome (`360px`–`412px`), iOS Safari (`390px`)  
**Build Status:** Production (`https://thephotobooth.in`)  

---

### Summary of Exploratory Checks Executed
Rather than logging synthetic defects, this log records real boundary, negative, and cross-viewport exploratory checks executed against the live production build:

| Check ID | Area Tested | Action / Edge Input | Observed Behavior | Result |
| :--- | :--- | :--- | :--- | :--- |
| **EXP-01** | Input Boundary (`"e.g. Paris"` caption) | Attempted to type >50 characters into the custom caption field | Input enforces `maxLength` constraint cleanly; text never overflows outside the strip margin. | **PASS** |
| **EXP-02** | Negative / Permission Denial | Blocked browser webcam access (`Block` in site settings) and clicked `"START THE BOOTH"` | App catches `NotAllowedError` gracefully and displays a clear prompt informing the user that camera permission is required before capturing. | **PASS** |
| **EXP-03** | Mobile Viewport Responsiveness | Tested landing page, booth selector, and capture studio at `360px` and `390px` widths | All CTAs, frame buttons, and preview canvases scale cleanly with zero horizontal scrollbar or overlapping elements. | **PASS** |
| **EXP-04** | Multi-Shot Exposure & Winding State | Completed full 4-frame sequence (`EXP 01/04` – `04/04`) under emulated media stream | `"WINDING..."` processing lock prevents premature export until canvas rendering completes; PNG downloads intact (`>10 KB`). | **PASS** |

---

### Minor UX Enhancement Observations (Low Priority / Backlog)
* **OBS-01 (Automation / Timing):** The 4-frame exposure + winding sequence takes ~32–35 seconds end-to-end, exceeding standard 30-second default timeouts in automated test runners unless configured (`test.setTimeout(60000)`).
* **OBS-02 (Keyboard Accessibility):** Adding `Enter` key submission inside the custom caption textbox would allow users to trigger `"SIGN & PRINT"` without moving back to the mouse/touch button.
