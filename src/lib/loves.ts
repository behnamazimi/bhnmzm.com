import "server-only"

/** Loves per post slug, from the PostHog endpoint in `endpoints/post-loves.yaml`. Empty when it can't be read, so posts still render. */
export async function getLoves(): Promise<Record<string, number>> {
    const {POSTHOG_APP_HOST: host, POSTHOG_PROJECT_ID: project, POSTHOG_ENDPOINT_KEY: key} = process.env
    if (!host || !project || !key) return {}

    try {
        const response = await fetch(`${host}/api/projects/${project}/endpoints/post-loves/run`, {
            headers: {Authorization: `Bearer ${key}`},
            next: {revalidate: 3600},
        })
        if (!response.ok) throw new Error(`PostHog answered ${response.status}`)
        const {results} = await response.json() as {results: [slug: string, loves: number][]}
        return Object.fromEntries(results)
    } catch (error) {
        console.error("Could not read post loves", error)
        return {}
    }
}
