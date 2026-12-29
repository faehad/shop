# Shop Accounts: setup

## Firebase (console.firebase.google.com)
1. Create a project, then add a **Web app**. Copy its config into `firebaseConfig` in `index.html`.
2. Authentication > Sign-in method: enable **Google**.
3. Firestore Database: create it in production mode. In **Rules**, paste `firestore.rules` and publish.
4. In Firestore data, create a collection `allowed`. Add one document per permitted Gmail, using the
   address (lowercase) as the **Document ID**. Any field will do, e.g. `ok: true`.

## GitHub Pages
1. Create a repository and upload `index.html` and `sw.js`.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. In Firebase > Authentication > Settings > **Authorized domains**, add `YOURNAME.github.io`.

## Google Drive backup
In console.cloud.google.com, select the same project and enable the **Google Drive API**.
If the OAuth consent screen is in "Testing", add your Gmail accounts as test users.

## Offline use
On each phone, open the site and sign in once **with internet**, then reload once.
Use "Add to Home screen" for an app-like icon. After that it works offline and syncs
when the app is open and the internet is back.

PDF: tap "Save as PDF" and choose "Save as PDF" in the print window.
