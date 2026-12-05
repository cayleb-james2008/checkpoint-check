# checkpoint-check

A Claude Code mod that puts a dot in the prompt footer: green when your session carries a marker that community testers link to an unreleased test model, red when the marker is empty.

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

Claude Code writes lines like `{"type":"atis-latch","atis":"..."}` into the session's local transcript file. The mod reads the last of those lines with `grep` when a session starts, at tool calls until it has an answer, and after each reply. A value shows a green dot. An empty value shows a red dot. With no line yet, there is no dot.

The mod makes no network requests and sends no prompts to a model.

## What the dot can and cannot tell you

- The `atis` field is undocumented and Anthropic has not said what it means. Reading a value as "next checkpoint" is a community interpretation, described in [this WorldofAI video](https://www.youtube.com/watch?v=xku8pGsNpdA).
- In a small test on 2026-12-05, the same Claude Code version wrote a value for a Sonnet 5.5 session and an empty one for Haiku 5.5 and Sonnet 4.6. That fits the interpretation. It does not prove it.
- It only detects. It cannot move you onto a checkpoint.
- In a new session the dot appears at the first reply's first tool call, or when that reply finishes if it uses no tools.
- A change later in a session shows when the current reply finishes.
- The two states differ only by color.
- Anthropic can change or remove the field at any time. The dot could then be missing or wrong.

## Requirements

A Claude Code version that supports mods, plus `/bin/sh` and `grep`. Tested on Linux with Claude Code 2.1.334 and 2.1.337. Not tested on macOS. Windows is not supported.

## Development

```
claude plugin validate .
claude plugin test .
```

This project is not affiliated with Anthropic.
