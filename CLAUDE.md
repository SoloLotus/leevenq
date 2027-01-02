# leevenq school

One-page Russian website for a sewing school in Gudermes.
Live: https://leevenqschool.site/

## Commands

- `npm ci`, `npm run dev`
- `npm run check` (types, lint, unit tests), `npm run format:check`
- `npm run build`, `npm run test:e2e` (needs `npx playwright install chromium`)
- `npm run images` after changing anything in `photos/`

## How we work

- The owner is a front-end developer. Answer in the language they write in, briefly.
- Make changes on a new branch and open a pull request. `main` publishes the live site.
- Editable content belongs in `src/config/site.ts`, not in components.

## Rules for the content

- Do not invent reviews, students, numbers or facts about the school.
- Reviews are real messages copied exactly, typos included. Do not edit or add any without the owner.
- No forms that only pretend to send. Sign-up goes to WhatsApp.
- Do not publish photos where students can be recognised without consent.
- Most visitors use phones. Keep the desktop layout as it is unless asked.

## Good to know

- The path prefix comes from the Pages settings at build time, so asset paths must go through the existing helpers.
- `hideFromSearch` in `site.ts` controls the `noindex` tag.
- A call button appears once `contacts.phoneDisplay` is set. Ask the owner whether the number takes calls first.
