import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On } from 'claude-code'

const BAND = {
  plugin: 'checkpoint-check',
  surface: 'desktop',
  component: 'AbovePrompt',
  props: { hasSurvey: false, isWorking: false, maxRows: 8, bodyColumns: 110, scroll: { offset: 0, bodyRows: 7 }, view: {} },
} as const

const line = (atis: string) => `{"type":"atis-latch","atis":"${atis}","sessionId":"s"}\n`

// A brand-new session: the transcript holds no marker line until the first request.
async function newSession($: Engine, on: On) {
  const transcript = { stdout: '', reads: 0, toolRuns: 0, broken: false }
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.info', () => ({ value: { transcriptPath: '/t/s.jsonl' } as never }))
  on('process.run', () => {
    transcript.reads += 1
    if (transcript.broken) throw new Error('no shell')
    return { value: { exitCode: 0, stdout: transcript.stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('tool.call', () => {
    transcript.toolRuns += 1
    return { result: {} }
  })
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('ui.render', { component: 'AbovePrompt' }, ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine band</Text>
  })
  await $.session.start({ cwd: '/t', surface: 'desktop', isInteractive: true })
  return transcript
}

async function dot($: Engine) {
  const ui = await $.ui.mount(BAND as never)
  const found = await ui.find({ type: 'Text', text: '●' })
  expect(await ui.find({ type: 'Text', text: 'engine band' })).toBeDefined()
  await ui.unmount()
  return found?.props.color
}

const finish = ($: Engine) => $.turn.complete({ answer: 'ok', durationMs: 1, isAborted: false, turnId: 't', reason: 'answer' })
const useTool = ($: Engine) => $.tool.call({ tool: 'Bash', command: 'ls' })

test('no dot before the first reply', async ($, on) => {
  await newSession($, on)
  expect(await dot($)).toBeUndefined()
})

test('green as soon as the first reply uses a tool, before it finishes', async ($, on) => {
  const transcript = await newSession($, on)
  transcript.stdout = line('0123456789abcdef')
  await useTool($)
  expect(await dot($)).toBe('success')
})

test('red when the marker is empty', async ($, on) => {
  const transcript = await newSession($, on)
  transcript.stdout = line('')
  await finish($)
  expect(await dot($)).toBe('error')
})

test('follows a change, and a failed read keeps the last answer', async ($, on) => {
  const transcript = await newSession($, on)
  transcript.stdout = line('0123456789abcdef')
  await finish($)
  transcript.stdout = line('')
  await finish($)
  transcript.stdout = ''
  await finish($)
  expect(await dot($)).toBe('error')
})

test('once known, tool calls stop reading the transcript', async ($, on) => {
  const transcript = await newSession($, on)
  transcript.stdout = line('0123456789abcdef')
  await useTool($)
  const reads = transcript.reads
  await useTool($)
  expect(transcript.reads).toBe(reads)
})

test('a failed lookup never blocks or repeats the tool', async ($, on) => {
  const transcript = await newSession($, on)
  transcript.broken = true
  await useTool($)
  expect(transcript.toolRuns).toBe(1)
})
