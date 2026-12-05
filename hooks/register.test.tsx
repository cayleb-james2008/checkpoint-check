import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'checkpoint-check', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: false, maxRows: 8, bodyColumns: 110, scroll: { offset: 0, bodyRows: 7 }, view: {} },
} as const
const line = (atis: string) => `{"type":"atis-latch","atis":"${atis}","sessionId":"s"}\n`

for (const [name, stdout, shown] of [
  ['a hash shows the indicator', line('0123456789abcdef'), true],
  ['an empty marker shows nothing', line(''), false],
  ['no marker line shows nothing', '', false],
] as const) {
  test(name, async ($, on) => {
    let looked = ''
    on('session.start', (_, e) => ({ cwd: e.cwd }))
    on('session.info', () => ({ value: { transcriptPath: '/t/s.jsonl' } as never }))
    on('process.run', (_, e) => {
      looked = e.argv[e.argv.length - 1] ?? ''
      return { value: { exitCode: 0, stdout, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
    })
    on('ui.render', { component: 'AbovePrompt' }, ($, e) => {
      const { Text } = $.ui.resolve(e)
      return <Text>engine band</Text>
    })

    await $.session.start({ cwd: '/t', surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount(BAND as never)

    expect(looked).toBe('/t/s.jsonl')
    expect((await ui.find({ type: 'Text', text: /Next checkpoint/ })) !== undefined).toBe(shown)
    expect(await ui.find({ type: 'Text', text: 'engine band' })).toBeDefined()
    await ui.unmount()
  })
}
