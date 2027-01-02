---
title: 'Built a skill that turns an idea into an explanatory video'
description: 'Explanatory Videos is a free, open source skill for coding agents. Give it a topic and it writes the script, builds the visuals and renders a narrated video.'
order: 130
created_at: '2027-01-02T08:00:00.000Z'
image: '/images/posts/built-a-skill-that-turns-an-idea-into-an-explanatory-video/cover.webp'
---

I built an AI skill called [explanatory-videos](https://github.com/behnamazimi/explanatory-videos).

You give it a topic, it writes a short voiceover script, builds the visuals, and renders a video in a style you pick. There are 15 styles now.

I wanted short explainers without opening a video editor. Narration, timing and visuals were the annoying parts, so the skill handles those.

Here is one it made about why the sky is blue, in the glyph style:

<video src="/images/posts/built-a-skill-that-turns-an-idea-into-an-explanatory-video/glyph.mp4" poster="/images/posts/built-a-skill-that-turns-an-idea-into-an-explanatory-video/glyph.webp" width="1280" height="720" controls playsinline preload="none" aria-label="Demo video: why the sky is blue, in the glyph style"></video>

It is free and open source, and works with Claude Code, Codex and similar tools that can run commands.

Install it with:

```bash
npx skills add behnamazimi/explanatory-videos
```

The code is [on GitHub](https://github.com/behnamazimi/explanatory-videos) and you can see all demos on [explanatory-videos.pages.dev](https://explanatory-videos.pages.dev).
