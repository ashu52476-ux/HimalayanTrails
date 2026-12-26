# Employee access setup

Use a separate Firebase test project for previews when possible. Firestore rules apply to every client of a project, including any live site using it.

1. In Firebase Authentication, enable Email/Password and retain Google. Confirm that every address in Vercel's ADMIN_EMAILS belongs to a trusted administrator. Use a verified owner account and copy its Firebase Authentication UID.
2. In the default Firestore database, create a crmOwners document with the UID as its document ID for each administrator. Add a descriptive field such as name. The document's existence grants owner access. Keep this list aligned with ADMIN_EMAILS, including when removing an administrator.
3. Review existing Firestore rules. Merge the rules in firestore.rules for crmOwners, crmStaff, hotels and packages, preserving unrelated collections. Remove overlapping grants that would permit broader access. Do not grant client writes to crmOwners. Publish only after testing in a test project or emulator. Verify owners retain access to hotels and packages. Test direct reads and writes as an employee without those permissions, and confirm denial.
4. Set CRM_STAFF_ENABLED to true in the appropriate Vercel environment and redeploy after rules are active. This flag gates employee sessions and account creation through the API. Firestore permissions are enforced separately by the database rules.
5. In Employees, choose Add employee. Enter the employee’s name and email, select permissions and save. For an existing Firebase account the same email is reused. The employee can use Set or reset CRM password with that email and complete the inbox steps. A verified email is required. No invitation email is sent by the dashboard.
6. Check access in a separate browser. Lead access covers all enquiries. Packages include margins and full editing and deletion. Hotels include rates and full editing and deletion. Edit the employee to revoke access or clear Active account. Existing screens may retain previously loaded information until refreshed. Disable the Firebase Authentication user as well when offboarding.

Run node --test tests/access.test.js for mocked API authorization tests. These tests do not exercise deployed Firestore rules.

## Enquiry delivery

Set ENQUIRY_SCRIPT_URL as a sensitive server variable on each deployment that accepts enquiries. Use the deployed Google Apps Script web app URL, never a VITE_ variable. Keep the endpoint, CRM keys and any service account files out of Git. For local tests run npm test. Tests use a mock endpoint and do not send email or write leads.

The public submissions handler in Apps Script must independently enforce its field limits, treat text as literal values and require authorization for any CRM action. After changing an Apps Script deployment, update ENQUIRY_SCRIPT_URL, redeploy and confirm delivery to the backup sheet before retiring the old deployment. Check whether the CRM uses that same deployment first.
