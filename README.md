# EpochWeave website

Nuxt 4 marketing site for https://www.epochweave.com. Every route is prerendered
to static HTML at build time.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public (deploy this folder)
npx serve .output/public
```

## Contact form

Copy `.env.example` to `.env` and set:

| Variable | Purpose |
| --- | --- |
| `NUXT_PUBLIC_CONTACT_API_URL` | Full URL the contact form POSTs JSON to. Empty: the form opens the visitor's email app instead. |

The value is written into the HTML, so set it **before** `npm run generate` and
rebuild after changing it. It is public; never put a secret in it.

The request and response are defined in `types/contact.ts`. In short:

- `POST`, `Content-Type: application/json`, body `ContactRequest`.
- Any 2xx means received. `422` with `{ "errors": { "email": "..." } }` shows
  messages under those fields. Anything else shows a retry message.
- If the API is on another domain, it must answer the `OPTIONS` preflight and
  allow the site's origin, `POST` and the `Content-Type` and `Accept` headers (CORS).
- Drop requests where `website` holds text: it is a spam trap people never see.
- Validate and rate-limit on the server too.

The sender is `public/js/contact.js`.

## How it is put together

- **No client-side Vue.** `features.noScripts` is on, so `ref` and `onMounted`
  do nothing in the browser. Menus, tabs, the form and motion are plain scripts.
- `public/assets/` is the design kit, copied from
  `.claude/skills/design-taste-frontend/assets`. Do not edit it; override in
  `public/css/site.css`, which also holds the brand colours and fonts.
- `app/components/home/` has one component per homepage section.
- `app/utils/site.ts`: name, domain, owner name, email, booking link.
- `app/utils/solutions.ts`: the five automations we lead with. Feeds the menu,
  footer and `/solutions/*`. Every figure there carries a source link.
- `app/components/demo/`: the product demos, drawn in HTML with invented companies.
  `public/css/demos.css` styles them. `public/js/demos.js` runs the savings calculator.
- `app/components/solution/`: the app recordings on each `/solutions/*` page and in the
  homepage hero. They are HTML interfaces, not video. `public/js/scenes.js` is the player
  (pointer, typing, camera, pause), `public/js/scene-scripts.js` says what happens in each
  one, and `public/css/solutions.css` styles them.
- `app/utils/services.ts`: the three services. Feeds the menu, footer, homepage
  cards and `/services/*`. Prices also appear in `HomePricing.vue`.
- `app/utils/photoCredits.ts`: photo attribution, required by the CC BY
  licences. Update it when you change `public/images/photos`.
- Blog: details in `app/utils/blog.ts`, text in `app/assets/blog/<slug>.md`.
- Page titles, descriptions and share tags: `usePageSeo()` on each page. The
  share image is `public/share.jpg`.
