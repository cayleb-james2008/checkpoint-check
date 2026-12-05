# checkpoint-check

A Claude Code mod that shows `● Next checkpoint` above the prompt when your session carries a marker that community testers link to an unreleased test model.

## Install

At the prompt of a terminal session:

```
/plugin install checkpoint-check --marketplace cayleb-james2008/checkpoint-check
```

From a shell:

```
claude plugin install checkpoint-check --marketplace cayleb-james2008/checkpoint-check
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `cayleb-james2008/checkpoint-check`, then Add plugin.

## How it works

Claude Code writes lines like `{"type":"atis-latch","atis":"..."}` into the session's local transcript file. When a session starts, and after each reply, the mod reads the last of those lines with `grep`. A value shows the indicator. An empty or missing value shows nothing.

The mod makes no network requests and sends no prompts to a model.

## What the indicator can and cannot tell you

- The `atis` field is undocumented and Anthropic has not said what it means. Reading a value as "next checkpoint" is a community interpretation, described in [this WorldofAI video](https://www.youtube.com/watch?v=xku8pGsNpdA).
- In a small test on 2026-12-05, the same Claude Code version wrote a value for a Sonnet 5.5 session and an empty one for Haiku 5.5 and Sonnet 4.6. That fits the interpretation. It does not prove it.
- It only detects. It cannot move you onto a checkpoint.
- In a new session the indicator appears after the first reply.
- Anthropic can change or remove the field at any time. The indicator would then stay hidden.

## Requirements

A Claude Code version that supports mods, plus `/bin/sh` and `grep`. Tested on Linux with Claude Code 2.1.334 and 2.1.337. Not tested on macOS. Windows is not supported.

## Development

```
claude plugin validate .
claude plugin test .
```

This project is not affiliated with Anthropic.
