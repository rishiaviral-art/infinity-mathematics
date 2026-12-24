# Student portal: setup

One-time setup, done in your Google account. Use a **new** sheet, separate from the waitlist.

The script also works on its own: `setup` then creates the "Infinity Portal" sheet for you.

1. Create a new Google Sheet and name it "Infinity Portal". Do not share it.
2. In the sheet: **Extensions → Apps Script**.
3. Replace the contents of `Code.gs` with this folder's `Code.gs`.
4. Press **+ → Script**, name it `Questions`, and paste in `Questions.gs`.
5. Choose the function `setup` in the toolbar, press **Run**, and allow the permissions.
   This creates the tabs and makes the account you are using the teacher.
6. **Deploy → New deployment → Web app**. Set *Execute as*: **Me**, and *Who has access*: **Anyone**.
7. Copy the web app address into `js/portal-config.js` on the website.

"Anyone" lets the website reach the script. It does not give anyone the data: every request
except asking for and entering a sign-in code needs a signed-in session.

## Day to day (no script changes)
- **Add a student:** sign in as teacher → Students → Add a student. Or add a row to the `Students` tab.
- **Remove access:** press *Remove access*, or set `active` to `no`. It applies on their next request.
- **Your own questions:** add rows to the `MyQuestions` tab.

| course | topic | question | answer | marks | solution |
|---|---|---|---|---|---|
| ig0580 | Bearings | The bearing of B from A is 070°. Find the bearing of A from B. | 250 | 2 | 070 + 180 = 250 |

Course codes: `ig0580`, `add0606`, `int0607`, `al9709`, `ibaa`, `ibai`.
For two answers, write `2, -3`. Only add questions you wrote or are licensed to use.

## If you change the script
Paste the new code, then **Deploy → Manage deployments → Edit → Version: New version**.
This keeps the same address.

## Limits
- A free Google account can email about 100 recipients a day, which caps sign-in codes.
- A sign-in lasts 14 days.
- Turn on two-step verification for the teacher account: whoever reads its email can sign in as you.
