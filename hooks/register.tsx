import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

const marker = atom({ plugin: 'checkpoint-check', key: 'marker' } as const, '')

// Claude Code writes {"type":"atis-latch","atis":"..."} into the transcript before requests.
// Undocumented. Community reading: empty = standard model, a hash = routed to a next checkpoint.
const LAST_MARKER = `grep '^{"type":"atis-latch"' -- "$1" | tail -n 1`

async function check($: EngineInterface) {
  const { transcriptPath } = await $.session.info()
  if (!transcriptPath) return
  const { stdout } = await $.process.run(['/bin/sh', '-c', LAST_MARKER, 'sh', transcriptPath], { timeoutMs: 5000 })
  const found = stdout.match(/"atis":"([^"]*)"/)?.[1] ?? ''
  await update($, marker, () => found)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const started = await next(e)
    await check($)
    return started
  }).catch(($, e, next) => next(e))

  on('turn.complete', async ($, e, next) => {
    await check($)
    return next(e)
  }).catch(($, e, next) => next(e))

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || !(await read($, marker))) return next(e)
    const below = await next(e)
    const { Box, Text } = $.ui.resolve(e)
    return (
      <Box flexDirection="column">
        {below}
        <Text color="success">● Next checkpoint</Text>
      </Box>
    )
  }).catch(($, e, next) => next(e))
}
