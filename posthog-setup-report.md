<wizard-report>
# PostHog post-wizard report

The wizard has completed a full PostHog integration for the DevEvent project. PostHog is initialised via `instrumentation-client.ts` (the Next.js 15.3+ approach) and proxied through `/ingest` rewrites in `next.config.ts` to avoid ad blockers. Two client-side events are captured at the most meaningful user-interaction points.

| Event name | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the "Explore Events" call-to-action button on the home page. | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on a featured event card to view its detail page. Properties: `event_title`, `event_slug`, `event_location`, `event_date`. | `components/EventCard.tsx` |

## Files created or modified

| File | Change |
|---|---|
| `instrumentation-client.ts` | Created — initialises PostHog client-side with reverse proxy host, exception capture, and debug mode in development. |
| `next.config.ts` | Added `/ingest` rewrites for the PostHog reverse proxy and `skipTrailingSlashRedirect: true`. |
| `components/ExploreBtn.tsx` | Added `posthog.capture('explore_events_clicked')` to the existing click handler. |
| `components/EventCard.tsx` | Converted to `'use client'`, added `posthog.capture('event_card_clicked', {...})` on link click. |
| `.env.local` | Created with `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST`. |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behaviour, based on the events we just instrumented:

- [Analytics basics (wizard) dashboard](https://us.posthog.com/project/507645/dashboard/1832781)
- [Explore Events clicks (wizard)](https://us.posthog.com/project/507645/insights/ApJZC3h5) — daily trend of CTA engagement
- [Event card clicks by event (wizard)](https://us.posthog.com/project/507645/insights/gjP5y9bA) — which events attract the most interest, broken down by slug
- [Explore to event detail funnel (wizard)](https://us.posthog.com/project/507645/insights/y5AQyLu5) — conversion from "Explore Events" click to event card click

## Verify before merging

- [ ] Run a full production build (`npm run build`) and fix any lint or type errors introduced by the generated code.
- [ ] Run the test suite — call sites that were rewritten or instrumented may need updated mocks or fixtures.
- [ ] Add `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` to `.env.example` and any team onboarding scripts so collaborators know what to set.
- [ ] Wire source-map upload (`posthog-cli sourcemap` or your bundler's upload step) into CI so production stack traces de-minify.

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
