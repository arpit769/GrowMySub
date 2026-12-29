# GrowMySub

GrowMySub is an English-language site for an organic subreddit growth service. It includes a plan selector, interactive example reports, a two-step application, direct contact links and a searchable library of 56 guides. Built with Next.js App Router, React and TypeScript.

## Local development

Use Node.js 22.18 or newer and npm.

```sh
npm ci
npm run dev -- -p 3210
```

Open [the homepage](http://127.0.0.1:3210/) or [the blog](http://127.0.0.1:3210/blog#guides). The server binds to loopback. A fresh checkout in development uses an embedded PGlite database. The **Save locally** button stores the application in `.data/postgres` on this computer. Use sample data for testing.

## Application settings

The [Apply drawer](components/Application.tsx) uses one submission destination at a time. Set environment variables on the server or in an ignored `.env.local` file and restart Next.js after changing them.

| APPLICATION_MODE | Behavior | Additional configuration |
| --- | --- | --- |
| `formspree` | Sends the validated request to Formspree. This is the default for a production build. | Set `FORMSPREE_FORM_ID` to the ID after `/f/` in the form URL. An absent or invalid ID returns an unavailable message. |
| `local` | Saves on the development machine. Only loopback hosts are accepted. This is the default for development. | Use one server per data directory. |
| `postgres` | Saves to a managed PostgreSQL database. | Set `DATABASE_URL` on the server and initialize the database with [lib/schema.sql](lib/schema.sql). |

**Formspree mode sends real submissions even on localhost.** Keep the ID in server configuration. Do not put a management API key in the app. To test without contacting the service, use the automated tests below or set `APPLICATION_MODE=local`.

The browser posts JSON to [POST /api/applications](app/api/applications/route.ts). The route checks the origin, limits the request to 16 KiB, and applies the same [validation](lib/application.ts) as the browser. Keep the original request host when running behind a proxy. The plan name and weekly total come from the [plan catalog](lib/plans.ts). Managed moderation costs $50 per week, either by itself or as an add-on.

Formspree receives the application fields, normalized subreddit, plan details, weekly cost, request ID and a short reference. The empty anti-spam field stays on the server. The app does not write a second copy to the database. Configure notifications and review submissions in Formspree. Verify any domain restrictions and notification settings before accepting public inquiries.

The drawer prevents repeat clicks during submission and keeps the fields on failure. The request ID and reference stay the same across a manual retry. If the connection times out after Formspree has accepted the request, a retry can create a second submission. Use the request ID to reconcile duplicates. Both database modes use a unique request ID to avoid duplicate rows.

## Site content

- [Plans and prices](lib/plans.ts) drive the landing page and the application summary. The [sample reports](components/Results.tsx) are illustrative.
- [Contact](app/contact/page.tsx) links directly to Telegram, WhatsApp and email. The Apply drawer is also available on Contact and Blog pages.
- [The guide catalog](lib/guides.ts) and [article files](lib/articles) define the library. The [keyword map](docs/keywords.md) lists target queries and related guides. Search and topic filters work locally.
- For a new article, add a unique slug and search query, relevant sources, internal links and an incoming link from an existing guide. Define its scene, Lucide icons and alt text in [lib/artwork.json](lib/artwork.json). Run `npm run illustrate` to regenerate the 1200×630 covers, 480px thumbnails and keyword map.
- [SEO defaults](lib/seo.ts) use the public canonical origin. The [sitemap](app/sitemap.ts) includes public pages and featured images. [Robots rules](app/robots.ts) exclude the application API. Set `GOOGLE_SITE_VERIFICATION` before building to include the optional public verification meta tag.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

The Node tests use mock Formspree responses and an in-memory test database. The build is local. For browser checks, start the built app with `npm start -- -p 3211`. With Google Chrome installed, run these commands in a separate terminal.

```sh
TEST_PORT=3211 npm run test:browser
TEST_PORT=3211 npm run test:seo
```

The browser suite intercepts application submissions, exercises validation, failure, retry and success states, and checks navigation, responsive layouts and accessibility. Only deliberately invalid requests reach the running application API. The SEO suite checks public routes, canonicals, metadata, structured data, images and links with JavaScript disabled.

Keep configuration, local data, dependency folders, build output and preview captures outside version control. Review `git diff --cached --name-only` and `git diff --cached --check` before publishing.
