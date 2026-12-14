---
title: 'My Terminal Setup, Loved by Me and My Coding Agent'
description: 'One guard line at the top of .zshrc keeps my whole setup for me and gives my coding agents a plain, fast shell.'
order: 90
created_at: '2026-12-12T12:00:00.000Z'
image: '/images/posts/my-terminal-setup-loved-by-me-and-my-coding-agent/cover.webp'
---

I don't sandbox all of my coding sessions with [Claude Code](https://code.claude.com/docs/en/overview), it means that the agents run in my terminal, with my shell and my config, and no doubt they run more commands in there than I do. It means a good terminal setup now has at least two user, me and my agents.

I (human) want oh-my-zsh, auto-suggestions, a pretty prompt, fuzzy search, and more and more. And they (agents) want plain output with zero interactivity, and common standard instead of made up aliases of mine. 

Both fit in the same setup and most of the work is just one guard line at the top of `.zshrc`, plus a little setup around it.

## Yes, zsh, and here is why

I'm on zsh. I've lived in it for years with oh-my-zsh and other community addons, and it's the default on Mac anyway. It works nicely with agents too.

So if you're on bash or fish or any other one, the idea still holds and you can read along, just with different files.

## What Claude Code does with your shell

When Claude Code needs a shell, it starts a non-interactive zsh, sources my `.zshrc`, and picks up the shell options, aliases, and functions it finds. Then it use those to run every command, each one in its own process.

So two things happen. My aliases and functions end up in the agent's commands, and the agent pays to load oh-my-zsh and the rest of my `.zshrc` for things it (should) never use.

And there is no terminal attached to those commands. That's good sometimes, like git doesn't open a pager without a terminal, so `git log` just prints. But sometimes it's bad, anything that opens an editor like `git commit` without `-m` or `git rebase -i`, can just hang there or fail.

So I gave each [zsh startup file](https://zsh.sourceforge.io/Doc/Release/Files.html) one job:

- `.zshenv`: for environment variables. Since every zsh reads it, so it remains tiny and runs no subprocesses.
- `.zprofile`: for PATH and related stuff.
- `.zshrc`: for oh-my-zsh and all my personal stuff, behind the guard.

All three live in your home folder, and you don't need to replace yours with mine. Just move things into the target file: secrets and exports to `.zshenv`, PATH to `.zprofile`, and keep the rest of your `.zshrc` as it is, and under the guard line.

## `.zshenv`: is it me or the agent?

Here is what I put in it. (Explained below the snippet)

```zsh
export LESS=-FRX

if [[ -n "${CLAUDECODE-}" ]]; then
  export IS_AGENT=1
  export GIT_EDITOR=true EDITOR=true VISUAL=true GIT_TERMINAL_PROMPT=0
  export PAGER=cat GIT_PAGER=cat GH_PAGER=cat MANPAGER=cat NO_COLOR=1
  export HOMEBREW_NO_AUTO_UPDATE=1
fi

# Just for me, kept out of agent shells
if [[ -z "${IS_AGENT-}" ]]; then
  export STORAGE_TOKEN=...
  export SIGNING_PASSWORD=...
else
  # Claude Code started from my terminal inherits these, so drop them
  unset STORAGE_TOKEN SIGNING_PASSWORD
fi
```

Claude Code sessions [set `CLAUDECODE=1`](https://code.claude.com/docs/en/env-vars) on everything they spawn, so it's the easiest thing to check. (Other coding agents like Codex or Cursor also have their own flag as far as I know. If you use more than one, check them all in the same `if`, mine is `[[ -n "${CLAUDECODE-}${CODEX_SANDBOX-}${CURSOR_AGENT-}${GEMINI_CLI-}" ]]`)

The editor line is an important one. [`GIT_EDITOR=true`](https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables) means git never opens an editor, and `GIT_TERMINAL_PROMPT=0` makes git fail instead of asking for a username and password. Then the agent knows what to do with an error.

This has its side effects though. A plain `git commit` without `-m` now aborts because the message is empty and merges and `git rebase --continue` just take git's default message. That's basically what I want from an agent, but I got surprised a couple of times seeing "Merge branch 'main'" commit.

The pager line is more of a backup for me and most of the tools ran without a terminal skip the pager and colors anyway. But Claude Code can also open shells from time to time that do have a terminal (like the tmux panes) and there `PAGER=cat` keeps things plain for me.

The second block is about keeping my tokens and secrets for myself. Whatever I export in `.zshenv` goes into every agent command, so one `env` madness and my secrets is gonna end up in logs. So mine only get exported only for “human”. And the `else` is important too because when I start Claude Code from my terminal, it inherits everything my shell exported, so the agent's shell has to unset those again.

This is not real security though. My agents run as me, so they can `cat ~/.zshenv` like any other file but here I trust the guardrails and intelligence and consider those cases an edge case and maybe even corner case. But if you should use a [sandbox](https://code.claude.com/docs/en/sandboxing) to keep agent away from your secrets.

## `.zprofile`: just PATH

```zsh
typeset -U path
path=($HOME/.local/bin /opt/homebrew/bin /opt/homebrew/sbin $path)
# and other path related stuff
export PATH
```

I put PATH and all PATH related stuff in this file but, why here and not in `.zshenv`? Because on Mac, `/etc/zprofile` runs `path_helper` in every login shell, and it reorders whatever you set before it including `.zshenv`.

And agents get it too. Claude Code's zsh is a login shell, so it reads `.zprofile` just like my own tabs do. That also means whatever you put in `.zprofile` runs for every agent shell, because the guard in `.zshrc` doesn't cover it. So I prefer to keep it as small as `.zshenv`, just PATH and all related to it.

If an agent can't find a tool that you can, check `.zprofile` and where Claude Code got its PATH, before rewriting the rest of your dotfiles.

## `.zshrc`: the guard line

```zsh
[[ -o interactive && -z "${IS_AGENT-}" ]] || return 0

export ZSH=$HOME/.oh-my-zsh
ZSH_THEME=""   # Starship draws the prompt
plugins=(git docker kubectl npm bun brew)
source $ZSH/oh-my-zsh.sh

(( $+commands[mise] ))     && eval "$(mise activate zsh)"
(( $+commands[fzf] ))      && source <(fzf --zsh)
(( $+commands[atuin] ))    && eval "$(atuin init zsh --disable-up-arrow)"
(( $+commands[zoxide] ))   && eval "$(zoxide init zsh)"
(( $+commands[starship] )) && eval "$(starship init zsh)"
(( $+commands[samecmd] ))  && eval "$(samecmd init zsh)"

# Gray suggestions as I type, and colors for the command line
for f in zsh-autosuggestions/zsh-autosuggestions.zsh zsh-syntax-highlighting/zsh-syntax-highlighting.zsh; do
  [[ -r /opt/homebrew/share/$f ]] && source /opt/homebrew/share/$f
done

# fzf finds files with fd and previews them with bat
export FZF_DEFAULT_COMMAND='fd --type f --hidden --exclude .git'
export FZF_CTRL_T_COMMAND=$FZF_DEFAULT_COMMAND
export FZF_CTRL_T_OPTS="--preview 'bat --color=always --style=numbers --line-range=:200 {}'"

alias ll='eza -l --git --group-directories-first'
alias rm='rm -i' cp='cp -i' mv='mv -i'
export MANPAGER="sh -c 'col -bx | bat -l man -p'"
```

That very first line is the whole trick. If the shell is not interactive or running by an agent, the file stops right there.

Each half has its own job. The interactive check catches Claude Code's own sourcing, because that shell is not interactive. `IS_AGENT` catches the shells Claude Code opens with a terminal, like those tmux panes. Those are interactive so without it they would load my whole setup, and with it they start fast and stay plain.

Everything below the guard is just for me. oh-my-zsh first, with no theme (Starship dress the prompt for me) and six plugins I use every day, they bring aliases. Most of them don't matter, no agent is going to type [`gst`](https://github.com/ohmyzsh/ohmyzsh/tree/master/plugins/git) but I do. 

And I have **[samecmd](https://github.com/behnamazimi/samecmd)** is how I run commands across projects. Every repo has its own way to start. Same for test and build. With samecmd I don't have to remember which one I'm in. 

Same with `rm -i`. It's my safety net, and I don't want it to change what `rm` does in an agent's command.

And the `$+commands` checks are there so a half/broken set up doesn't show me a list of errors.

## The tools I use

| Tool | Why |
| --- | --- |
| [oh-my-zsh](https://ohmyz.sh) | Plugins, completions and git aliases, just for me |
| [Starship](https://starship.rs) | Fast prompt, same config in any shell |
| [Atuin](https://atuin.sh) | Ctrl-R history with directory, exit code and duration |
| [fzf](https://github.com/junegunn/fzf) | Ctrl-T for files, Alt-C for folders |
| [zoxide](https://github.com/ajeetdsouza/zoxide) | `z proj` jumps to the folder I meant |
| [ripgrep](https://github.com/BurntSushi/ripgrep), [fd](https://github.com/sharkdp/fd) | Fast search. Claude Code's own search runs on ripgrep |
| [eza](https://github.com/eza-community/eza), [bat](https://github.com/sharkdp/bat) | Nicer `ls` and `cat`, under their own names |
| [delta](https://github.com/dandavison/delta) | Readable diffs as my git pager |
| [lazygit](https://github.com/jesseduffield/lazygit) | Where I review what the agents changed |
| [mise](https://mise.jdx.dev) | Runtime versions per project |
| [samecmd](https://github.com/behnamazimi/samecmd) | To run same commands across projects |

If you want the same set, almost all of it is one Homebrew command, and oh-my-zsh and samecmd have their own installers:

```bash
brew install starship atuin fzf zoxide ripgrep fd eza bat git-delta lazygit mise zsh-autosuggestions zsh-syntax-highlighting
# replaces your .zshrc (keeps the old one as .zshrc.pre-oh-my-zsh), so bring your stuff back under the guard
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
curl -fsSL https://github.com/behnamazimi/samecmd/releases/latest/download/install.sh | bash
```

I have two rules so these stay safe to share with agents.

I never alias over `ls`, `cat`, `grep`, `find` or `cd`. The guard hides my aliases from agents anyway, but I want those commands to work same on servers and in snippets I copy from docs. So eza is `ll` and zoxide is `z`.

And of course env variables win over config. In my global `.gitconfig` I have `core.pager = delta` (set it with `git config --global core.pager delta`), and `GIT_PAGER=cat` overrides it in every agent shell. So plain `git diff` stays a normal patch any tool can read with or without a terminal.

## How I check it

To be honest I don't because the setup is working and why should I. but only for the sake of having a proof this article I wanted to look at my shell the way an agent sees it. If you've followed the steps and want to validate the setup, you can do it with the commands below. The first one prints nothing, and the second one should print `true`.

```bash
CLAUDECODE=1 zsh -ic 'source ~/.zshrc; alias ll'
CLAUDECODE=1 zsh -c 'echo $GIT_EDITOR'
```

I also timed how long does Claude Code wait every time it loads my `.zshrc` before it can run anything, with and without this setup:

| Sourcing `.zshrc` as an agent | Time |
| --- | --- |
| Without the guard | 642 ms |
| With the guard | 7 ms |

Without the guard the agent shell loads all the plugins and every tool, and that takes 642 ms. With the guard, the file stops at the first line so it takes only 7 ms to initialize.

I'm not saying every command got 90x faster. The docs don't say how often Claude Code sources the config, it's probably once per session. But my agents stopped paying for my whole setup, and I didn't give up a single plugin.

With this setup the agents get plain output. No editors, no pagers, none of my aliases. And I still get everything I love: Starship dressing my prompt, Atuin remembering every command, fzf and zoxide for jumping around, etc. 

If you take one thing from this, take the guard line. Put it at the top of your `.zshrc`, (or Bash profile) run the two check commands, and see what your agents were loading all this time.