# Speaker booking site

A simple, accessible website where visitors can request a meeting with a public speaking coach.
It is plain HTML, CSS and JavaScript, so there is nothing to install.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page: all the text, sections and the booking form |
| `styles.css` | The teal and gray design |
| `script.js` | Form checks and sending. Two settings at the top |

## 1. Put it on GitHub (no terminal needed)

1. Sign in at github.com (or create a free account).
2. Click the **+** at the top right, then **New repository**.
3. Name it `speaker-site`. Keep it **Public**. Click **Create repository**.
4. On the new repo page, click **uploading an existing file**.
5. Drag in `index.html`, `styles.css`, `script.js` and `README.md`. All files must sit at the top level, not inside a folder.
6. Click **Commit changes**.

## 2. Publish it with GitHub Pages

1. In your repo, open **Settings**, then **Pages** (left menu).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
4. Wait one to two minutes and refresh. Your link appears at the top:
   `https://YOUR-USERNAME.github.io/speaker-site/`

If your fellowship uses a different publisher (Netlify, Vercel and similar), connect it to this same repo. No build settings are needed because the files are already finished.

## 3. Make the form send requests to your email

A GitHub site cannot receive form data by itself, so this uses a free form service.

1. Go to formspree.io and create a free account.
2. Click **New form**, name it "Meeting requests", and enter the email that should receive bookings.
3. Copy the form address. It looks like `https://formspree.io/f/abcd1234`.
4. In GitHub, open `script.js` and click the pencil icon to edit.
5. Replace the line `formEndpoint: "https://formspree.io/f/YOUR_FORM_ID"` with your real address.
6. Change `contactEmail` to your real email too. Click **Commit changes**.
7. Wait a minute, open your site, and send yourself a test request. Formspree may ask you to confirm your email the first time.

Until you do this, the form still works: it opens the visitor's email app with the request filled in.

## 4. Make it yours

Search for these in `index.html` and replace them:

- `Jordan Ellis` (page title, logo, About section, footer). This is a placeholder name.
- The About text ("Replace this text with your own story...").
- The four services and their descriptions.
- `Times are in Eastern Time (ET)` and the three time windows, if you are in another time zone.
- The FAQ answers.

In `script.js`, change `contactEmail`. The footer email updates automatically.

## 5. Colors

All colors are at the top of `styles.css` under `:root`. The teal is `--teal-800` and the grays are `--gray-*`.
If you change a color, check the contrast at webaim.org/resources/contrastchecker (aim for 4.5:1 or higher for text).

## Accessibility built in

- "Skip to main content" link for keyboard users
- Visible focus outlines on every control
- Every form field has a label, and errors are announced to screen readers
- Text colors meet WCAG AA contrast (checked)
- Works at 200 percent zoom and on phones with no sideways scrolling
- Animations turn off for people who prefer reduced motion

## Limits

This is a request form, not a live calendar. Visitors choose a preferred day and time, and you confirm by email.
If you want people to pick from your real open slots, embed Calendly or Cal.com on the page.
