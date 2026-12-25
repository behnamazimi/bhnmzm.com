---
title: 'Vibe Coding vs Agentic Coding: Explained simply'
description: 'What vibe coding actually is, what changes with agentic coding, and when to do which.'
order: 100
created_at: '2026-12-25T12:00:00.000Z'
image: '/images/posts/vibe-coding-vs-agentic-coding/cover.webp'
---

Ever since Andrej Karpathy coined the term Vibe Coding in early 2025, we have all heard the term a thousand times. But its definition has been a bit unclear. Basically it means code is cheap now and non-software engineers can easily develop software using AI. But we also know that's not everything about it. And not all LLM-written code is vibe coding.

Many of us are already quite happy about how fast we can do stuff with AI. The technical stuff was taking hours, chores were boring but a must-do. But at the same time, we are worried about code quality, security, reliability, and even worried about losing our skills by losing our independence as we rely on AI a bit more every day.

So here we are gonna look at what vibe coding actually is and what changes with agentic coding. Then we get to when to do which.

## What vibe coding actually is

Vibe coding is when we say what we want and AI writes it. If it doesn't look right, we keep prompting until it does. Speed is the whole point. Karpathy called it [fully giving in to the vibes](https://x.com/karpathy/status/1886192184808149383), and he meant it for weekend projects. And for that exact use case, it works really well.

The vibe coding loop is short. We just prompt again and again until we get the desired result. We often have almost no idea what the code looks like as the AI gives us satisfying results, especially the new models.

![The vibe coding loop: we prompt, AI writes it, we check the result, and we prompt again](/images/posts/vibe-coding-vs-agentic-coding/vibe-coding-loop.svg)

It's great for prototypes and demos, or when we just want to see if an idea works. Someone who never wrote code can have a working prototype pretty quickly. The trouble starts when that prototype and its code go to production.

AI is great at giving us what we ask for and assuming details we didn't provide. And those assumptions and under-the-hood decisions do not always match the main intent and long-term goals of the project. A software engineer can judge the codebase and the outcome of the code in a way that AI cannot without proper steering. And that is where understanding the code comes in.

## Why AI misses the big picture

AI models first learn from a huge amount of text. Then coding models are often trained further to keep a number high, a score. This part of the training rewards whatever a grader scores higher. In the coding world that can be something like whether the tests pass.

So I think AI will focus on the stuff it can get scored on now and won't care much about the stuff that only shows up long term. We can already see a bit of this with tests. In [a benchmark called SpecBench](https://arxiv.org/abs/2605.21384), the top agents passed almost all the tests they could see, but did worse on the hidden ones. That's also why I think they're weaker where quality only shows up long after the work is graded, like long-term strategy or keeping code easy to change.

There is a reason for AI not being able to focus on the big picture at the same time it's doing the tactical details, and part of it is because of the context. The context is everything the model can see. Essentially, the information provided to the model when it answers us, like files, tests, docs, our prompt, and more. The model's attention is limited and more context doesn't mean better answers. [Chroma tested 18 models](https://trychroma.com/research/context-rot) and they got less reliable as the input got longer (Chroma sells a database for AI apps, so keep that in mind). Messy dependencies or explaining why some dev did something two years ago are hard.

That's where we need an engineering mindset. Someone with an engineering mindset has the right language, and knows what to ask and when to ask it to steer the agent toward the best outcome.

## What changes with agentic coding

Agentic coding is where the AI is used as a tool by a developer or someone who has a good understanding of the codebase and product. Karpathy himself later suggested [agentic engineering](https://addyosmani.com/blog/agentic-engineering/) as a name for this more serious way of working. The agent reads the codebase, plans, writes the code, runs the tests, updates the docs, and knows how to work with different tools. Basically it's doing all the hands-on work we can do ourselves but in a much less painful way. Just making it easier.

Any product that needs iteration needs someone who understands the codebase and the product. It's fine if they use AI to understand it, but a human should still be able to steer the big picture. In vibe coding it's just a human prompting about what they see in the result, with no idea what a small decision they make would lead to in the long term.

Even what we ask is different. In vibe coding we say something like "make the login page look better". In agentic coding we give it a goal and the limits, like "add password reset, use our existing email service, don't touch the login flow and write tests for it". We know what we want and mostly how we want it. Then the agent makes a plan and we approve it before it implements it.

In vibe coding, we are the feedback loop. We run it, see what's broken and prompt again. In agentic coding the agent can do a big part of that itself. It runs the tests, sees what failed, fixes it and tries again.

But the tool can be the same in both. We can use any AI coding agent like Claude Code, plan and run the tests with it and never look at the code, and that is still vibe coding. The difference is whether we set the limits, get involved in the decisions, review the code, and own the result.

![The agentic coding loop: we set the goal and limits, the agent plans, we approve, the agent writes, runs tests and fixes until it works, and we review](/images/posts/vibe-coding-vs-agentic-coding/agentic-coding-loop.svg)

## We are still in control

The agent does more on its own, so it may sound like we are less involved, but we are not. We are more involved in the decision-making process: we approve the plan, and we review the code it writes.

Humans who have the proper mindset and language (domain expertise, in this case software engineers), and are more involved in the agentic pipeline, help the agent stay focused. They steer it towards the big picture, and they prevent wrong assumptions by getting involved in big decisions.

## Why agents need a harness

The next point is around security. Nowadays agents can do a lot on their own. They are able to read and write code and execute commands. They can even use external tools, so they need a proper harness. The more strong an agent is, the more control it needs.

This does not mean we should restrict them, but it does mean that in case of a mistake they can't go too far. Modern coding agents like Claude Code are making this easier by providing guardrails and the possibility to run agents in safe environments like sandboxes.

Basically a harness is everything around the model that turns it into an agent: the context, the tools it can use, the loop it runs in, and the rules about what it can do and when it should ask us. Here I'm focusing on the rules, because that's the safety part. For example, I only give write access to the files in the working directory, and for anything outside of that, it doesn't get a pass without my approval.

![The harness: the model can write inside the working directory, and everything outside needs my approval](/images/posts/vibe-coding-vs-agentic-coding/agent-harness.svg)

## When to use which

This post is not about choosing between the two, but about understanding both and choosing the right approach based on our tasks and needs.

In a prototype or a weekend project, vibe coding is a good choice for a quick bug fix or trying a new design. It's good for doing some chores too.

For new features or bug fixes in production, agentic coding with us driving it is a better choice. The same goes for products that actually need to survive and serve users, where we need to have an acceptable level of understanding of the product and how it's built.

And honestly it doesn't have to be one or the other. We can vibe code the prototype or POC to see if the idea works, and when it's time to make it a real product, switch to agentic coding.

## What about our skills?

And about losing our skills, I think the skill doesn't go away, it just moves. We write less code by hand, but we need to be better at design and reviewing, and we have to know what good code and good architecture look like. And we need to get ourselves more familiar with how to build reliable and maintainable systems and codebases.

But that only works if we keep reading and understanding what the agent writes. If we stop doing that, then yes, we'll lose it. Anthropic, the company behind Claude, ran [a small study](https://www.anthropic.com/research/AI-assistance-coding-skills) with 52 developers learning a new library. The ones who used AI scored 50% on a quiz about it, though the ones among them who used it to understand the code, not just to write it, did better. The ones who coded by hand scored 67%.

So vibe code the weekend project and enjoy it. But if it's something people will use, stay as close as possible to the codebase and its architecture and make sure you can still explain it and lead the changes in it. And don't forget that we still own it, even if the agent writes it.
