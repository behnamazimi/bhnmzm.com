import {afterEach, beforeEach, expect, it, vi} from "vitest"
import {getLoves} from "./loves"

vi.mock("server-only", () => ({}))

beforeEach(() => {
  vi.stubEnv("POSTHOG_APP_HOST", "https://posthog.test")
  vi.stubEnv("POSTHOG_PROJECT_ID", "1")
  vi.stubEnv("POSTHOG_ENDPOINT_KEY", "key")
  vi.spyOn(console, "error").mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it("maps endpoint rows to counts by slug", async () => {
  vi.stubGlobal("fetch", async () => Response.json({results: [["a", 3]]}))
  expect(await getLoves()).toEqual({a: 3})
})

it("returns no counts when PostHog fails", async () => {
  vi.stubGlobal("fetch", async () => new Response("", {status: 500}))
  expect(await getLoves()).toEqual({})
})

it("does not call PostHog without a key", async () => {
  vi.stubEnv("POSTHOG_ENDPOINT_KEY", "")
  const fetch = vi.fn()
  vi.stubGlobal("fetch", fetch)
  expect(await getLoves()).toEqual({})
  expect(fetch).not.toHaveBeenCalled()
})
