# Romantic New Year 2027 surprise

## Run it
Needs Node 18 or newer.

    npm install
    npm run dev       # open the address it prints
    npm run build     # creates dist/

## Put it online
Run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop (sign in so the link stays up).

## Make it yours
Press the gear (top right) to change names, messages, photos, reasons, music, colours and sections.
Those changes are saved **only in your browser**. So that the recipient sees them:

1. In the panel press **Copy settings**.
2. Paste into `src/data/preset.json`, replacing `null`.
3. `npm run build` and upload `dist` again.

Copied settings include `"locked": true`, which hides the gear and editing buttons. While it is in
`preset.json`, set it to `false` (or put `null` back) to edit again.

Permanent defaults are in `src/data/defaultContent.js`. Photos are in `public/images`, and the melody
(made for this project, so no copyrighted music) is `public/audio/romance.mp3`.

Uploaded photos and songs are kept in browser storage, which is limited (about 5 MB). The panel warns
you if it is full.

## Layout
    src/components   one file per section, plus effects and the settings panel
    src/data         default content, preset, image and export helpers
    src/hooks        countdown and saved settings
    src/styles       Tailwind and theme
