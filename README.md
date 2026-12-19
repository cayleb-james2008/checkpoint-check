# checkpoint-check

**Claude Code mod that puts a green or red dot in your prompt footer when a session carries the community-linked next-checkpoint marker.**

v0.1.2 &nbsp;·&nbsp; Claude Code &amp; Desktop mod &nbsp;·&nbsp; zero network requests &nbsp;·&nbsp; [install guide](INSTALL.md) &nbsp;·&nbsp; [changelog](CHANGELOG.md) &nbsp;·&nbsp; MIT

Reads the local session transcript with `grep` for `atis-latch` entries: green when the marker carries a value, red when empty, hidden until a line appears. Not affiliated with Anthropic.

## Install

**Send this repo to your agent:**

```text
Install checkpoint-check from https://github.com/cayleb-james2008/checkpoint-check
```

Agents follow [INSTALL.md](INSTALL.md) to register the marketplace and install the plugin.

**Or install yourself:**

- **From a shell:**

  ```sh
  claude plugin marketplace add cayleb-james2008/checkpoint-check
  claude plugin install checkpoint-check@checkpoint-check
  ```

- **Inside a Claude Code prompt:**

  ```text
  /plugin install checkpoint-check --marketplace cayleb-james2008/checkpoint-check
  ```

<details>
<summary>Claude Desktop install</summary>

In Claude Desktop, where `/plugin` does not run: click `+` next to the prompt box, choose **Plugins**, click **Add marketplace** with `cayleb-james2008/checkpoint-check`, and add `checkpoint-check`.

</details>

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

## Requirements & development

Requires a Claude Code version that supports mods, plus `/bin/sh` and `grep`. Tested on Linux with Claude Code 2.1.334 and 2.1.337. Not tested on macOS. Windows is not supported.

```sh
claude plugin validate .
claude plugin test .
```

The tests in `hooks/register.test.tsx` cover the no-dot, green, red, footer-label, change, failed-read and tool-call cases. CI runs both commands on every push and pull request. Agent notes and the repository layout are in [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE). Use it, fork it, ship it.
