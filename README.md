# Speaker booking site

A simple, accessible website where visitors can request a meeting with a public speaking coach.
It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

**Live site:** https://YOUR-USERNAME.github.io/speaker-site/ (replace with your link)

## How it works

1. A visitor fills in the booking form: name, email, meeting type, a preferred weekday and a time of day.
2. The page checks the form and shows clear error messages if anything is missing.
3. The request is sent through [Formspree](https://formspree.io) to the speaker's email.
4. The speaker replies by email to confirm a time.

This is a request form, not a live calendar. To let visitors pick from real open slots, a Calendly or Cal.com embed could be added.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page: all the text, sections and the booking form |
| `styles.css` | The teal and gray design |
| `script.js` | Form checks and sending. Two settings at the top |

## Editing the site

- **Text:** edit `index.html`. "Speaker Name" is a placeholder for the speaker's real name, and the About section is placeholder text.
- **Services and FAQ:** also in `index.html`.
- **Time zone:** the form says "Times are in Eastern Time (ET)". Change that line and the three time windows if needed.
- **Form address and email:** the two settings at the top of `script.js` (`formEndpoint` and `contactEmail`).
- **Colors:** at the top of `styles.css` under `:root`. If you change a color, check text contrast at webaim.org/resources/contrastchecker (aim for 4.5:1 or higher).

## Hosting

The site is published with GitHub Pages: repo **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
Any change committed to the repo goes live within a minute or two.

## Accessibility

- "Skip to main content" link for keyboard users
- Visible focus outlines on every control
- Every form field has a label, and errors are announced to screen readers
- Text colors meet WCAG AA contrast
- Works at 200 percent zoom and on phones with no sideways scrolling
- Animations turn off for people who prefer reduced motion
