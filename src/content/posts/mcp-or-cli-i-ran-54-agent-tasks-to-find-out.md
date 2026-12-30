---
title: 'MCP or CLI? I ran 54 agent tasks to find out'
description: 'I gave a coding agent the same design system docs through an MCP server and a CLI to measure context bloating and token consumption'
order: 120
created_at: '2026-12-30T09:00:00.000Z'
image: '/images/posts/mcp-or-cli-i-ran-54-agent-tasks-to-find-out/cover.webp'
---

TL;DR: I gave a coding agent our design system docs through an MCP server and through a CLI to measure context bloating and token consumption. the quality was the same and total tokens were closer than I expected. The CLI kept the context smaller but took more turns, so before you rewrite an MCP server, measure it's costs. 

Our design-system comes with an MCP server, wired in our internal SDLC workflow and people's setups and agents use its tools to look up components, props, design tokens and guidelines.

Recently they were many people saying MCP servers filling the context window way more than they are actually should, and "make it a CLI" is the popular fix. So I tested that advice on ours.

I asked Claude to create three setups:

- MCP with every tool definition loaded at the start (upfront).
- MCP where the agent sees tool names and loads definitions when it needs them (on demand).
- A CLI: one command with `--help`, filters and pipeable output.

Before running anything, I also decided what would count as a win: either 25% fewer tokens or clearly better quality. The CLI had to prove itself, while the MCP won by default.

I ran six tasks, from a quick prop lookup to building a full page with the components. Each setup did every task three times, so that's 18 runs per setup and 54 in total. The numbers looked like this:

| What I measured                                                                    | MCP, upfront | MCP, on demand | CLI     |
| ---------------------------------------------------------------------------------- | ------------ | -------------- | ------- |
| Runs that passed every automated check                                             | 18/18        | 18/18          | 18/18   |
| Average code quality score, from an AI judge that didn't know the setup (out of 3) | 2.83         | 2.81           | 2.83    |
| Average tokens processed over the whole task                                       | 116,600      | 122,789        | 118,263 |
| Average peak context: the most tokens in the context window at once                | 29,474       | 27,072         | 25,443  |
| Average model turns: how many times the model was called per task                  | 4.3          | 5.5            | 5.6     |

Nearly all the savings over the upfront MCP come at the start. After that, every setup adds about 18,000 tokens of docs, code and replies.

![Tokens in context at the peak, at the start plus added while working. MCP upfront: 11.8k + 17.7k. MCP on demand: 8.3k + 18.8k. CLI: 7.5k + 17.9k.](/images/posts/mcp-or-cli-i-ran-54-agent-tasks-to-find-out/context-chart.png)

## What surprised me

So, it literally proved that a smaller context doesn't always mean fewer tokens, because every turn processes the context again. The CLI and the on-demand MCP both started with a light context, then used up the savings by taking extra turns.

Also I saw that the on-demand loading closes much of the context size gap between the MCP and the CLI. With each task weighted equally, the CLI's peak context was **17% smaller** than the upfront MCP's, but **only 5% smaller** than the on-demand one's.

I also checked the tool definitions, assuming we could save some tokens and context by optimizing them. And it turns out half of their size was one list of version numbers, repeated in 90% of the tools. So before rewriting anything, check the tool definitions and look for what repeats.

## Limits

This was one model (Claude Sonnet 5.6) in one client (Claude Code 2.1.345), with three repeats per task. Every run passed the automated checks, so I think the tasks were too easy to reveal small quality differences but I also didn't want to overkill it.

Also, I measured how full the context got, not how well the model stayed focused with existing context. The quality stayed the same, but worth mentioning again that these were all short sessions with only one MCP server connected. So in a long session with many servers, it might turn out differently.

## Which one to pick, MCP or CLI

| Pick MCP when                        | Pick a CLI when                      |
| ------------------------------------ | ------------------------------------ |
| Some of your users have no shell     | Every user has a shell               |
| You want to deploy once for everyone | It should work offline               |
| A remote service controls the access | Output is large and worth filtering  |
| Your client loads tools on demand    | Your client loads everything upfront |

If you already have one that works, keep it and look for potential optimizations. Here is a prompt you can give your agent to find them:

```markdown
This repo/dir contains an MCP server or CLI that coding agents use. Reduce its context footprint without losing functionality.

1. Set a baseline. Run it locally and find everything that enters an agent's context before its first call, then count the tokens. Do the same for typical and largest responses. Name the tokenizer.
2. Find where the tokens go, starting with the largest costs. For each one, ask whether the agent needs it, needs it now, and needs it more than once.
3. Measure each proposed saving on a scratch copy, don't estimate it.
4. Show a table, biggest saving first: file and line, change, tokens before and after, and whether it is backward compatible. If not, say who it breaks.

If something is already fine, say so. Don't change the repo until I approve.
```

Good luck! 
