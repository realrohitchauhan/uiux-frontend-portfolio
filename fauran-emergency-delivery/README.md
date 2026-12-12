# Fauran — Urgent Delivery. Zero App. Zero Signup.

> **An exam admit card left on a desk. A passport needed across town. Spare keys outside a locked door.**
> When someone is panicking, forcing them to download a 90 MB app and fill a signup form is broken UX. **Fauran** lets them dispatch a verified bike rider in a mobile browser — with **just a phone number**.

---

### Why Fauran Exists (The Real Use Case)
Apps like Porter or Swiggy Genie are built for planned, everyday errands. In a **one-time emergency**, stressed users abandon slow onboarding, SMS OTPs fail indoors, and budget Android phones kill browser tabs when switching to GPay or WhatsApp.

**Fauran strips away everything except the emergency:**
* **Book in 4 Calm Steps:** `Item Template` → `Phone Verify` → `Fixed Fare Pay` → `Live Track + 4-Digit PIN` *(Name, email & saved addresses are requested **only after** delivery).*
* **Receiver / Family Pays (Built for India):** Student stranded at an exam hall? Toggle **"Receiver / Family pays"** to send a 1-tap UPI link on WhatsApp to parents at home.
* **WhatsApp-First + Low-Memory Recovery:** Pre-filled WhatsApp verification removes typing OTPs under stress—with persistent *"Waiting"* recovery banners plus **SMS & Voice Call** fallbacks so no user ever gets stuck.
* **Lean Parcel Safety:** Closed-pouch pickup photo, prohibited-items declaration, 4-digit handover PIN, and an optional tamper-evident pouch (`+₹25`).

---

### Interactive Prototype & Failure Simulator (`index.html`)
Built inside an authentic mobile-browser frame (`fauran.in`) paired with a **Recruiter Edge-Case Simulator** so teams can test not just the happy path, but **5 designed failure states**:

| Screen / Edge Case | What It Solves |
| :--- | :--- |
| **WhatsApp Return Interrupted** | Keeps booking alive if Android kills Chrome; instant SMS/Voice fallback |
| **UPI App Switch Pending** | Calm Amber hold banner (`#FEF3C7` + `#451A03`) with Card fallback |
| **No Rider Found Nearby** | Honest search-widening (`3 km Free`) or user-chosen `+₹30 Priority Boost` |
| **Wrong Delivery PIN** | Retry limit + 1-tap receiver call verification without panic |
| **Cancel Booking** | Upfront ₹ refund rule shown clearly before confirming cancellation |

*Visual System: Deep Navy (`#0F1F38`) + Calm Green (`#15805A`) • Accessible Amber for warnings • Red strictly for genuine errors.*

---

### Portfolio Pitch Line
> *"I designed & coded **Fauran** — a browser-first emergency delivery prototype built for high-stress moments. It replaces app installs and upfront signups with WhatsApp-first verification, Receiver Pays UPI, and 5 calm failure-recovery flows: [Live Link]"*
