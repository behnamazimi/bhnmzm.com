import posthog from "posthog-js"

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN
const isDev = process.env.NODE_ENV === "development"

// off in local dev unless started with `npm run dev:posthog`
if (!isDev || process.env.NEXT_PUBLIC_POSTHOG_IN_DEV) {
    if (token) {
        posthog.init(token, {api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST, ui_host: "https://eu.posthog.com", defaults: "2026-08-30"})
    } else if (isDev) {
        console.error("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured")
    }
}
