# Pavan Kumar Muppalaneni — ServiceNow Developer & Trainer Portfolio

A premium, responsive static portfolio: HTML, CSS and vanilla JavaScript. No framework and no build step, and it hosts free on GitHub Pages.

**Theme:** a deep blue and green palette inspired by ServiceNow, blended with Vagdevi Technologies indigo and red (the Training section uses the real Vagdevi logo).

## Files

```
index.html                         Content and structure
styles.css                         Theme, layout, responsive rules
script.js                          Menu, scroll reveal, typing effect + typing sound, skill tabs, work filters, copy-email, progress bar, card spotlight
assets/vagdevi-logo.png            Original Vagdevi logo (for light backgrounds)
assets/vagdevi-logo-light.png      White variant used on the dark site
assets/Pavan_Muppalaneni_Resume.pdf  Downloadable résumé
```

## Sections

Hero → Stats → About → Certifications (5) → Services (for clients) → Skills (tabbed) → Experience timeline → Selected work (filterable) → Training (Vagdevi) → Contact

## Publish free with GitHub Pages

1. Create a **public** repo named exactly `YOUR-GITHUB-USERNAME.github.io`.
2. Upload everything in this folder, including the `assets` folder, to the repo root.
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then click Save.
4. After 1–2 minutes the site is live at `https://YOUR-GITHUB-USERNAME.github.io`.

## Before publishing — check these

- **Résumé PDF**: it contains your phone number. Upload it only if you want the number public, or replace it with a version that leaves the phone number out.
- **Client names** (Panasonic, Bank of America): they come from your résumé. Confirm that TCS policy allows you to name them publicly. If it doesn't, replace them with "Global electronics manufacturer" and "US banking client".
- **Credential links**: add your ServiceNow certification verification URLs to the Certifications section if you have them.
- **"Open to roles" pill** in the hero: change the text if your availability changes.

## Typing sound

The keyboard sound is generated in the browser with the Web Audio API, so there is no audio file to upload. Browsers block sound until a visitor interacts with the page, so it starts **off**. Visitors switch it on with the **Sound** button, and the site remembers their choice.

## Edit common things

- Rotating hero phrases: the `phrases` array in `script.js`
- The funny code in the hero: the `<pre class="cw-code">` block in `index.html`
- Colors: the `:root` variables at the top of `styles.css`
- Email: search `pavan.muppalaneni18@gmail.com` in `index.html`

## Preview locally

Run `python -m http.server 8000` in this folder, then open http://localhost:8000
