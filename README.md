# Timesheet Pie

Timesheet Pie v1.1.2 is an offline-capable Progressive Web App (PWA) for
tracking rostered and worked hours and preparing reports for Woolworths,
Centrelink and APM. It uses Australia/Perth time (AWST).

## Features

- Check current totals and outstanding reports on the dashboard.
- Add, edit, confirm or delete shifts from the timesheet or monthly calendar.
- Record absences and compare actual hours with the original roster.
- View paid time in hours and minutes or decimal hours. Shifts over five
  hours default to a 30-minute unpaid break, which you can adjust.
- Review past reports, mark them complete and see when changed hours need review.
- Use the system's light or dark theme.

Each date supports one shift. Shifts must start and finish on the same day.

## Reporting periods

| Report | Period | Hours counted |
| --- | --- | --- |
| Woolworths | Monday to Sunday | Worked |
| Centrelink | Two Monday-to-Sunday weeks | Worked, with weekly and fortnightly totals |
| APM | Thursday to Wednesday | Worked plus rostered |

The Centrelink cycle uses 7 December 2026 as its fixed reporting date
reference. Each report covers the 14 days before its reporting date.
Marking a report complete records its status locally and does not submit it.

## Installation and offline use

1. Open the hosted app over HTTPS while online. For local development,
   serve the project directory with a static web server on `localhost`.
2. Let the first load finish so the service worker can cache the app.
3. To install, choose **Install app** or **Add to Home Screen** where
   available. You can also use the app in a browser tab.

Once caching succeeds, you can reopen the app, record shifts and review
reports offline. The service worker serves cached files first and uses the
network for missing files. Reconnect to receive application updates.

## Local data, backup and restore

The browser stores shifts, report completion records and the last backup
export date in `localStorage` for this site. There is no account or automatic
sync between browsers or devices. **Clearing site data can erase your records.**

- **Export** — In **Settings**, select **Export backup**. Save the dated JSON
  file somewhere safe. It includes shifts, original rosters and report
  completion records.
- **Restore** — In **Settings**, select **Restore from backup** and choose the
  JSON file. The app validates it and shows record counts before asking for
  confirmation. **Restoring replaces all existing shifts and completion
  records.** Export a copy of your current data first.

## Project architecture

The app runs entirely in the browser with no build step, external libraries
or backend services.

| File | Role |
| --- | --- |
| `index.html` | Application screens and navigation |
| `style.css` | Responsive layout and light and dark themes |
| `app.js` | Vanilla JavaScript for the interface, calculations, storage and backups |
| `manifest.json` and `icons/` | PWA installation settings and icons |
| `sw.js` | Precaches the app and removes older Timesheet Pie caches on activation |

Made with a generous helping of pie.
