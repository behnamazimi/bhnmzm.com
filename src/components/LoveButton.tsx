"use client"

import posthog from "posthog-js"
import {useState, useSyncExternalStore} from "react"
import {LoveBurst} from "./LoveBurst"
import {focusRing} from "./focus"
import {Heart} from "./illustrations"

const storageKey = (slug: string) => `loved:${slug}`
const noSubscribe = () => () => {}

function readLoved(slug: string) {
    try {
        return localStorage.getItem(storageKey(slug)) !== null
    } catch {
        return false
    }
}

export function LoveButton({slug, count}: { slug: string; count: number }) {
    const stored = useSyncExternalStore(noSubscribe, () => readLoved(slug), () => false)
    const [choice, setChoice] = useState<boolean | null>(null)
    const [change, setChange] = useState(0)
    const loved = choice ?? stored
    // the server count is cached, so it may not include this reader's love yet
    const shown = Math.max(count + change, loved ? 1 : 0)

    const toggle = () => {
        const next = !loved
        setChoice(next)
        setChange(change + (next ? 1 : -1))
        if (posthog.__loaded) posthog.capture(next ? "post_loved" : "post_unloved", {slug})
        try {
            if (next) localStorage.setItem(storageKey(slug), "1")
            else localStorage.removeItem(storageKey(slug))
        } catch {
            // storage blocked: the choice still counts, it just isn't remembered
        }
    }

    // reversed row: the heart holds the right edge, so it doesn't jump when the number comes and goes
    return (
        <button type="button" onClick={toggle} aria-pressed={loved} aria-label={`Love this post${shown > 0 ? `, ${shown} so far` : ""}`}
                className={`inline-flex min-h-11 min-w-11 cursor-pointer flex-row-reverse items-center gap-2 font-mono text-[15px] ${loved ? "text-ink" : "text-muted hover:text-accent"} ${focusRing}`}>
            <span className="relative isolate">
                {/* `choice` is only set by a click, so the heart stays still on load */}
                {choice && <LoveBurst/>}
                <Heart tint={loved ? "fill-pink" : undefined} className={choice ? "animate-beat" : ""}/>
            </span>
            {shown > 0 && shown}
        </button>
    )
}
