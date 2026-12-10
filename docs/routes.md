# Approved v1 route map

These are design destinations. Batch 1 implements no routes. Expose each navigation item only after its behavior exists. Keep guest scanning available from account screens.

| Destination | Purpose and Stitch reference |
|---|---|
| / | Home and quick scanner; 01 desktop/mobile. Clearly identify the illustrative preview. |
| /#how-it-works | Canonical How It Works destination from all pages. Both 01 variants have the how-it-works anchor. Support direct arrival, navigation scroll and keyboard focus. |
| /scan | Guest/account scanner; 02 desktop/mobile. Share count, privacy notice, language selection and submission logic with Home. 03 is the pending state on this route. |
| /scan/result | Transient assessment; 04 desktop/mobile, 05, 06 and 07. Explain all four outcomes. On direct visit/refresh without a result, offer a new scan. Keep message/evidence out of URLs and persistent storage. |
| /awareness and /awareness/:slug | Reviewed educational hub and detail (08, 09). Search/filter and reset empty results. Feature reviewed UPI guidance initially. Publish only working links. |
| /privacy and /about | Disclosure, reporting and purpose (10, 11). Update prototype policy, provider terms and contact details before release. |
| /login and /register | Split-screen account forms (12b, 13b); retain Continue as Guest. Login submits credentials then opens the dashboard. Signup leaves history off. Avoid prototype links that bypass authentication. |
| /forgot-password and /reset-password | Missing exports. Reuse the approved account form layout. Generic request confirmation, expired/used link, successful reset, back to login. Rendered review required. |
| /dashboard | Authenticated Overview, using 14 sidebar and cards. New Scan, consent and safety resources even with history off. Use counts of saved assessments only. |
| /history | Authenticated list based on 14. Expand View summary in place. Separate off, empty, filtered-empty and save failure states. Confirm individual and bulk deletion. |
| /settings | Account/privacy controls (17), explicit opt-in off by default. Distinguish disabling saving, clearing records and deleting the account. Review exact deletion flow before implementing. |
| Unmatched route and shared errors | 18 provides 404, server error, offline, invalid/empty/oversized input, unavailable AI, rate limits and empty states. Provide a relevant recovery action. |

Guest navigation includes Home, Scan, Awareness, How It Works, About and entry to login/signup. Authenticated navigation includes Dashboard, New Scan, History, Awareness, Settings, Privacy and Logout. Logout revokes the session before announcing success. Use a mobile drawer, accessible focus return and a safe internal destination after session expiry.

Future references 15 (/scan/url) and 16 (/scan/image), dark mode, reports and downloads have no active v1 navigation. Preserve those exports. A saved assessment cannot reconstruct the original live result.
