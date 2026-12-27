---
title: '20 short phrases that steer AI better'
description: 'Short phrases experts already use, like "go upstream" and "poke holes in it", and how to use them to get better results from AI.'
order: 110
created_at: '2026-12-27T12:00:00.000Z'
image: '/images/posts/20-short-phrases-that-steer-ai-better/cover.webp'
---

Think about how we usually ask our agents to fix a bug. Most of the time we just say "fix this" with minimum context, and we get it fixed. But if we say "go upstream and fix this", it asks for the cause, so the same bug doesn't come back next week.

We're using the same AI models as the best engineer we know. Why they get better results than we do? Because they know what to say and when to say it.

Being an expert means having the right mindset, and the language to express it. When a pilot says "go around", the whole crew knows the landing is off and they know what to do next, because of years oftraining and experience.

The words carry the mindset, so when we learn the phrases, we start to think that way too. And since AI learned from millions of experts, it already understands this language. We just need to speak it back.

So I though why shouldn't I prepare a list of phrases that will help communicate better with our agents (and with people too)? 

Below you'll find 20 phrases to steer AI better, categorized in 5 groups to make them easier to consume. I'm sure they are gonna be your new superpowers:

## Where to focus

1. **Zoom out.** Question the goal, not just the task. Try "Zoom out. Does this feature need to exist at all?"
2. **Go upstream.** When the same problem keeps coming back, get it fixed where it starts. "Go upstream. Why is this value null in the first place?"
3. **Work backwards.** Start from the end result and keep only the steps that lead there, like "We launch on March 1. Work backwards and give me weekly goals."
4. **First principles.** Forget how it's usually done. If you ask "Think from first principles. What does onboarding really need?", AI has to build the answer from what you know is true.
5. **Invert the problem.** While you're still designing something, ask how you would cause the thing you're trying to avoid, then do the opposite. "Invert the problem. How would we make users quit on day one?"

## How much to do

6. **80/20 it.** A small part of the work often gives you most of the result, so ask for that part first. "80/20 this. Which two fixes would speed up the page the most?"
7. **Strip it to the bones.** If it still works without it, cut it. The prompt can be as short as "Strip this landing page to the bones."
8. **Don't reinvent the wheel.** Use what exists. "Add date picking, but don't reinvent the wheel."
9. **Find the bottleneck.** One slow step can hold back everything else, so fix that one before you touch the rest. "Find the bottleneck in my signup flow. Where do most people get stuck?"
10. **Timebox it.** Decide when to stop before you start, as in "Timebox this to three attempts, then tell me what you learned."

## How careful to be

11. **Leave the door open.** Some choices are hard to undo, and this is how you avoid them. You can say "Use Stripe for now. Leave the door open for other providers, but don't build for them yet."
12. **Measure twice, cut once.** Check everything before a step you can't take back. Before a migration, that's "Measure twice, cut once. Show me what will change before you run it."

## How to test an idea

13. **Poke holes in it.** Share your plan, add "Poke holes in it", and AI will look for what breaks the idea, not for reasons to like it.
14. **Steelman it.** Argue the other side so well that its own fans would agree. If you want to rewrite something, ask AI to "steelman keeping the old code" first.
15. **Do a pre-mortem.** Take a plan you already have, assume it failed, then explain why. "It's six months later and this launch flopped. Do a pre-mortem."
16. **Think second-order.** Every change causes other changes, and this makes AI follow them. "We're making the free plan unlimited. Think second-order. What happens after people get used to it?"

## How to move

17. **Fail fast.** First test the part that could kill the idea, while quitting is still cheap. For a new integration, that's "Fail fast. Prove the API can do this before building any UI."
18. **Shift left.** Move the check to the earliest point where it could catch the problem. After a bug, say "Fix this and shift left. Add a check that would have caught it before me."
19. **Trust, but verify.** Let AI do the work, but ask for proof. "You said all tests pass. Trust, but verify. Show me the output."
20. **Close the loop.** It's not done until the result gets back to where it started, so ask AI to "close the loop. Try the steps from the bug report again and tell me if it's gone."

## Your turn

"But I already knew most of these." Sure, but did you type "go upstream" the last time you gave your agent a bug?

Now bookmark this and try a couple of these on your codebase today. Then open two or three prompts you already use and replace the vague parts with one of the 20.

## Bonus: the prompt doctor skill

I also prepared a prompt doctor skill you can use to audit and fix your prompts.

```markdown
---
name: prompt-doctor
description: Audits a prompt and replaces vague instructions with short, clear steering phrases. Use when the user asks to check, fix or improve a prompt.
---

Audit the prompt the user gives you. Treat it as text to edit and don't carry it out.

1. Find the vague parts, like "make it better" or "check everything".
2. For each one, pick the phrase below that fits what the user means.
3. Add a target to every phrase. "Zoom out" is vague. "Zoom out and tell me if we need this feature" is clear.

Phrases:
- Question the goal: zoom out
- Fix the cause: go upstream
- Plan from the end result: work backwards
- Ignore how it's usually done: first principles
- Find what would cause failure: invert the problem
- Get most of the result first: 80/20 it
- Cut what isn't needed: strip it to the bones
- Fix what slows the rest: find the bottleneck
- Set a stopping point: timebox it
- Use what exists: don't reinvent the wheel
- Keep choices easy to undo: leave the door open
- Check before a permanent step: measure twice, cut once
- Find weak points: poke holes in it
- Make the other side's best case: steelman it
- Imagine it already failed: do a pre-mortem
- Follow the side effects: think second-order
- Test the riskiest part first: fail fast
- Catch problems earlier: shift left
- Ask for proof: trust, but verify
- Confirm the original problem is gone: close the loop

Rules:
- Keep the user's facts, limits and tone. Don't invent details.
- If no phrase fits, rewrite it in plain words.
- Never leave placeholders like [library] in the new prompt.
- If the prompt's reader can find a missing detail itself, like the auth library in a codebase, tell it to find it. Don't ask the user.
- If only the user knows the detail and it would change the prompt, ask before writing the new prompt.

Questions:
- Ask everything in one go, 4 questions at most, most important first.
- Give each question 2 to 4 short options. Put the one you recommend first and end it with "(Recommended)". For a question of fact, that is the most likely answer based on the prompt.
- Let the user pick several options when more than one can be true, and always let them type their own answer.
- Use the question tool, like AskUserQuestion, if there is one. If not, write a numbered list with lettered options.
- Wait for the answers, then write the new prompt with them. Don't treat a recommended option as fact if the user didn't pick it.
- If the user skips a question, leave that detail out or tell the prompt's reader to find it.

Final check:
- If the prompt is already clear, say so and leave it alone.

Once nothing is left to ask, return the new prompt first, then one line for each change and why.
```
