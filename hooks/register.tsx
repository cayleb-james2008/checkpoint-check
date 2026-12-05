import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { CheckpointMarker } from '../types'

// null = not known yet (no dot), '' = standard model (red), a hash = next checkpoint (green).
const atis = atom({ plugin: 'checkpoint-check', key: 'atis' } as const, null as CheckpointMarker)

// Claude Code writes {"type":"atis-latch","atis":"..."} into the transcript before requests.
// Undocumented. Community reading: empty = standard model, a hash = routed to a next checkpoint.
const LAST_MARKER = `grep '^{"type":"atis-latch"' -- "$1" | tail -n 1`

async function check($: EngineInterface) {
  const { transcriptPath } = await $.session.info()
  if (!transcriptPath) return
  const { stdout } = await $.process.run(['/bin/sh', '-c', LAST_MARKER, 'sh', transcriptPath], { timeoutMs: 5000 })
  const found = stdout.match(/"atis":"([^"]*)"/)
  if (found) await update($, atis, () => found[1] ?? '')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const started = await next(e)
    await check($)
    return started
  }).catch(($, e, next) => next(e))

  // A first reply can run for many minutes, so look at its first tool call too.
  // This sits in front of every tool: a failed lookup is swallowed here, so the call below runs exactly once.
  on('tool.call', async ($, e, next) => {
    try {
      if ((await read($, atis)) === null) await check($)
    } catch {
      // turn.complete looks again.
    }
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    await check($)
    return next(e)
  }).catch(($, e, next) => next(e))

  // SessionMode is the label area at the right of the prompt's footer, the closest slot to the model selector.
  on('ui.render', { component: 'SessionMode' }, async ($, e, next) => {
    const value = await read($, atis)
    if (value === null) return next(e)
    const labels = await next(e)
    const { Box, Text } = $.ui.resolve(e)
    return (
      <Box flexDirection="row" columnGap={1}>
        {labels}
        <Text color={value ? 'success' : 'error'}>●</Text>
      </Box>
    )
  }).catch(($, e, next) => next(e))
}
