# ITM 101 Cloud Project Submission Checklist

Live app URL: <https://calendar-e4b52.web.app>

## Before submitting

- [ ] Run `firebase login`.
- [ ] Run `firebase use calendar-e4b52`.
- [ ] Run `firebase deploy --only hosting`.
- [ ] Copy the HTTPS Hosting URL into the assignment submission.
- [ ] Open the URL in a private/incognito window and confirm the app loads.
- [ ] Open Settings → Your account and confirm Google sign-in works.
- [ ] Refresh while signed in and confirm the session remains.
- [ ] Sign out and confirm the sign-in button returns.
- [ ] Test creating a task, completing it, creating a goal, and opening Week
      and Month views.

## Rubric evidence

| Criterion | Evidence to show |
|---|---|
| URL provided | The deployed Firebase Hosting HTTPS URL |
| Cloud deployment | Firebase Console → Hosting deployment |
| Database and/or authentication | Firebase Console → Authentication → Google enabled, plus the app's signed-in account display |
| Completion | Live task/goal/calendar workflow on the deployed URL |

The app uses Firebase Authentication for account identity. Schedule content is
stored locally in the browser and can be moved with Settings → Backups → Export
backup / Restore backup.
