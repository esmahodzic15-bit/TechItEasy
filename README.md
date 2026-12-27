# TechItEasy
 
TechItEasy connects people who are struggling with technology with volunteers willing to help them out.
 
## What's inside
- **Help directory:** Browse common topics (phones, laptops, Wi-Fi, email, online safety, etc.) and find volunteers who can help with them.
- **Volunteer sign-up:** Anyone can apply to volunteer by listing their skills, city, and availability. New applications start as `pending` until someone approves them.
- **Admin page (`/admin`):** A login-protected page built with Firebase Auth so we can approve, reject, or delete applications directly in the app instead of editing Firestore manually.
- **Accessibility touches:** Responsive layout, clear safety reminders, and `-` / `+` buttons to adjust the text size.
- **Demo fallback:** If Firebase isn't connected or empty, the app falls back to a few local demo profiles (`SEED_VOLUNTEERS`) so the directory isn't blank.
 
## Built with
- React, TypeScript, Vite, CSS Modules
- Firebase (Cloud Firestore + Authentication)
 
## Running it locally
```bash
npm install
npm run dev