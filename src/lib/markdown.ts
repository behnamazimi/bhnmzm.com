import type {Code, Root, RootContent} from "mdast"
import {getImageProps} from "next/image"
import {remark} from "remark"
import remarkGfm from "remark-gfm"
import remarkHtml from "remark-html"
import {bundledLanguages, codeToHtml, createCssVariablesTheme} from "shiki"
import {focusRingOnDark} from "@/components/focus"

// Token colors come from --shiki-* variables set in globals.css, so code uses the site's term palette.
const theme = createCssVariablesTheme({name: "site", variablePrefix: "--shiki-"})

const COPY_ICON = '<svg data-icon="copy" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
const CHECK_ICON = '<svg data-icon="check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
const COPY_BUTTON = `<button type="button" data-copy aria-label="Copy code" class="group absolute right-2 top-2 inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-term-edge bg-term-token text-term hover:border-term-string data-copied:text-term-string ${focusRingOnDark} [&_[data-icon=check]]:hidden data-copied:[&_[data-icon=check]]:block data-copied:[&_[data-icon=copy]]:hidden">${COPY_ICON}${CHECK_ICON}</button>`

function codeNodes(node: Root | RootContent, found: Code[] = []): Code[] {
    if (node.type === "code") found.push(node)
    if ("children" in node) node.children.forEach(child => codeNodes(child, found))
    return found
}

// Turns each fenced code block into highlighted HTML with a copy button.
function highlightCode() {
    return async (tree: Root) => {
        await Promise.all(codeNodes(tree).map(async node => {
            const lang = node.lang && node.lang in bundledLanguages ? node.lang : "text"
            const html = await codeToHtml(node.value, {lang, theme})
            Object.assign(node, {type: "html", value: `<div class="relative">${html}${COPY_BUTTON}</div>`})
        }))
    }
}

// Serves local raster images through the Next image optimizer; SVGs and remote images stay as they are.
function optimizeImages(html: string) {
    return html.replace(/<img src="(\/images\/[^"]+\.(?:jpe?g|png|webp))"/g, (_, src: string) => {
        // width and height only satisfy getImageProps; with `sizes` set they don't affect the srcset
        const {props} = getImageProps({src, alt: "", width: 1344, height: 756, sizes: "(min-width: 768px) 616px, 100vw"})
        const escape = (value = "") => value.replaceAll("&", "&amp;")
        return `<img src="${escape(props.src)}" srcset="${escape(props.srcSet)}" sizes="${props.sizes}" loading="lazy" decoding="async"`
    })
}

export async function markdownToHtml(markdown: string) {
    // sanitize is off so the highlighted HTML survives; posts are our own files in the repo, not user input.
    const result = await remark().use(remarkGfm).use(highlightCode).use(remarkHtml, {sanitize: false}).process(markdown)
    // Links leaving the site open in a new tab.
    return optimizeImages(result.toString()).replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
}
