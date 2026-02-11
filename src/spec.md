# Specification

## Summary
**Goal:** Rebuild the existing Valentine surprise page without changing functionality.

**Planned changes:**
- Preserve the single-purpose Valentine prompt with exactly two prominent options: “Yes” and “No”, with all user-facing text in English.
- Maintain the evasive “No” button behavior on desktop (pointer proximity) and mobile (touchstart/touch proximity).
- On “Yes”, show the success state message “Good choice” and display the existing meme image as a static frontend asset from `frontend/public/assets/generated`.

**User-visible outcome:** Users see the same Valentine prompt with “Yes” and an evasive “No”; choosing “Yes” reveals “Good choice” and the meme image.
