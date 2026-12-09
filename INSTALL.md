# Installing checkpoint-check

## For AI agents

If the user sent you `https://github.com/cayleb-james2008/checkpoint-check` and asked you to install `checkpoint-check`, run these steps:

1. Check if `claude` CLI is available and install from the GitHub marketplace:

   ```sh
   claude plugin marketplace add cayleb-james2008/checkpoint-check
   claude plugin install checkpoint-check@checkpoint-check
   ```

   (Or inside a Claude Code session: `/plugin install checkpoint-check --marketplace cayleb-james2008/checkpoint-check`.)

2. If the user is in **Claude Desktop**: tell them to click `+` next to the prompt box -> **Plugins** -> **Add marketplace** with `cayleb-james2008/checkpoint-check` -> **Add plugin**.

3. Note platform requirements: tested on Linux with Claude Code 2.1.334 and 2.1.337 (requires `/bin/sh` and `grep`; Windows is not supported).

---

## Uninstall

```sh
claude plugin uninstall checkpoint-check@checkpoint-check
```
