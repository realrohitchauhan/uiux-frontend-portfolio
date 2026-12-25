# Fauran — Browser-First Emergency Delivery Prototype

**Live Prototype:** https://realrohitchauhan.github.io/uiux-frontend-portfolio/fauran-emergency-delivery/  
**Full UX Case Study:** https://realrohitchauhan.github.io/uiux-frontend-portfolio/fauran-emergency-delivery/case-study.html

## Background

Most delivery apps (Porter, Swiggy Genie, Borzo) work well for planned errands, but they add too much friction during a one-time emergency—like a forgotten exam admit card, spare house keys, or urgent medicine. People in a hurry do not want to download an app or fill out a full signup form just to book one bike rider.

Fauran is a mobile-web UX prototype built around that single situation: urgent two-wheeler delivery in a browser using only a phone number.

## Key Flows Included

- **Book (`fauran.in/book`):** Quick item templates (document, medicine, keys, charger), pickup/drop inputs, a "Who hands over at pickup?" toggle, and three upfront speed tiers (`Now`, `Within 1 hour`, `Today`).
- **Verify (`fauran.in/verify`):** Phone number login only. Starts with a pre-filled WhatsApp check so users don't have to wait on delayed SMS OTPs, with SMS and voice-call fallbacks if WhatsApp fails.
- **Review & Pay (`fauran.in/review-pay`):** Fixed fare summary, an optional sealed tamper-evident pouch (`+₹25`), safety declaration, and a **Receiver / Family pays** option (for cases where someone at the drop or pickup point needs to pay via UPI).
- **Live Track (`fauran.in/track`):** Verified rider details, route progress bar, a 4-digit handover PIN, and a WhatsApp tracking share button.
- **Post-Delivery (`fauran.in/delivered`):** Name, email receipt, and rider rating are kept optional and asked only after the item is delivered.

## Edge Cases & Failure States

The desktop view includes a side panel next to the mobile frame to test five non-happy paths:
- Interrupted WhatsApp verification (keeps the browser session alive instead of restarting)
- UPI payment pending after switching apps
- No rider found nearby (option to widen radius or add a `+₹30` priority boost)
- Wrong delivery PIN entered at drop-off
- Booking cancellation with clear refund rules

## Files

- `index.html` — Mobile browser frame + interactive edge-case simulator panel
- `case-study.html` — Full 12-section UX Case Study essay (design principles, failure recovery, trade-offs, and metrics)
- `styles.css` — Deep navy (`#0F1F38`), calm green (`#15805A`), amber warnings, and red error states
- `script.js` — Screen routing, fare updates, OTP/WhatsApp fallbacks, and failure state triggers

---

© 2026 Rohit Chauhan — Portfolio Case Study.
