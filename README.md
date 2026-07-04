# Slip Check — mocked demo

A **mocked** sales demo for the slip-verification idea. Point the phone camera at a
slip's QR → instant result: ✅ Correct / ❌ Fake / ⚠️ Duplicated. **No real bank or
API is involved** — it recognises one slip you register as "real" and calls everything
else fake. It exists to test *desirability*, not to verify real money.

## What you need

- A phone (Android or iOS — both work).
- **Two slips with QR codes:**
  - **Slip A — the "real" one.** Any genuine PromptPay slip with a scannable QR.
  - **Slip B — the "fake" one.** *Any other QR code* that isn't Slip A (a second slip, or any QR). The app calls anything that isn't Slip A "fake".

## Serve it (camera needs HTTPS)

The camera will **not** work by double-clicking `index.html` (`file://` is blocked).
Serve the folder over HTTPS:

- **In the field (recommended):** drag this `slip-verification` folder onto
  [Netlify Drop](https://app.netlify.com/drop) → you get an instant `https://…` URL.
  Open it on the phone and "Add to Home Screen" so it looks like an app.
- **Testing on a laptop:** `npx serve` in this folder, open the `localhost` URL.

## First-time setup (once per device)

1. Open the URL, allow camera.
2. Tap **⚙️** → the blue "Setup" banner appears.
3. Scan **Slip A** once → "บันทึกแล้ว / Real slip registered". Done.

(The registration is remembered on that device. To change the real slip, tap ⚙️ and scan a different one.)

## Presenting (loss-first — see the project spec)

Talk about their losses **first**, before showing anything. Then reveal the demo:

1. Scan **Slip A** → ✅ **ถูกต้อง** (Correct).
2. Scan **Slip A again** → ⚠️ **สลิปซ้ำ** (Duplicated — "the app remembers this slip").
3. Scan **Slip B** → ❌ **สลิปปลอม** (Fake — "not in the bank system").
4. Tap **🔄 เริ่มใหม่** to reset before the next prospect (Slip A verifies clean again).

Tap the result to dismiss and keep scanning.

## Files

- `index.html` — the app (camera + UI).
- `slip-logic.js` — the correct/fake/dup decision (pure function).
- `verify.js` — self-check: `node verify.js`.
- `jsQR.js` — vendored QR reader (works offline once the page has loaded).
