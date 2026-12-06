import { expect, test } from 'claude-code/testing'

// Each hook here stands for the engine beneath the plugin.
const ENGINE_SECTIONS = [
  { id: 'intro', text: 'You are Claude.', scope: 'shared' as const },
  { id: 'env', text: 'Today is a day.', scope: 'session' as const },
]

const COMPOSE = {
  model: 'claude-test',
  promptModel: 'claude-test',
  surfaces: ['terminal'] as const,
  tools: [],
  outputStyle: null,
  traits: [],
}
const RUN = { args: '', origin: { kind: 'composer' as const }, presentation: { isFullscreen: false, columns: 80 } }

type Section = { id: string; text: string; scope: string }
const rule = async ($: { prompt: { compose: (e: typeof COMPOSE) => Promise<{ sections: readonly Section[] }> } }) => {
  const { sections } = await $.prompt.compose(COMPOSE)
  const found = sections.find(s => s.id === 'artifact-annotate:rule')
  if (!found) throw new Error('no artifact-annotate section')
  return found
}

test('adds the review rule last, as a session section', async ($, on) => {
  on('prompt.compose', () => ({ sections: ENGINE_SECTIONS }))
  const { sections } = await $.prompt.compose(COMPOSE)

  expect(sections.length).toBe(3)
  expect(sections[0]!.id).toBe('intro')
  const last = sections[2]!
  expect(last.id).toBe('artifact-annotate:rule')
  expect(last.scope).toBe('session')
  expect(last.text).toContain('review, approve, decide on or comment on')
  expect(last.text).toContain('save it as a file')
  expect(last.text).toContain('Annotations on the artifact above:')
  expect(last.text.includes('VERDICTS')).toBe(false)
})

test('the settings pick the mode and the verdicts', { options: { mode: 'always', verdicts: 'ship, hold, why?' } }, async ($, on) => {
  on('prompt.compose', () => ({ sections: ENGINE_SECTIONS }))
  const text = (await rule($)).text

  expect(text).toContain('any HTML page, whether you publish it as an artifact or save it as a file')
  expect(text).toContain('set VERDICTS to ["ship","hold","why?"]')
})

test('/annotate toggles off and on, and tells the model', async ($, on) => {
  on('prompt.compose', () => ({ sections: ENGINE_SECTIONS }))
  on('command.register', () => ({ value: { command: 'annotate' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const off = await $.command.run({ ...RUN, command: 'annotate' })
  expect(off.text).toBe('Annotation layer: off (added only when you ask), for this session.')
  expect(off.context?.[0]).toContain('only when the user asks')
  expect((await rule($)).text).toContain('only when the user asks')

  const back = await $.command.run({ ...RUN, command: 'annotate' })
  expect(back.text).toBe('Annotation layer: on for review pages, for this session.')
  expect((await rule($)).text).toContain('review, approve')

  const always = await $.command.run({ ...RUN, command: 'annotate', args: 'always' })
  expect(always.text).toBe('Annotation layer: on for every HTML page, for this session.')

  const status = await $.command.run({ ...RUN, command: 'annotate', args: 'status' })
  expect(status.text).toBe('Annotation layer: on for every HTML page.')

  const reset = await $.command.run({ ...RUN, command: 'annotate', args: 'reset' })
  expect(reset.text).toBe('Annotation layer: on for review pages, back to your setting.')

  const bad = await $.command.run({ ...RUN, command: 'annotate', args: 'sometimes' })
  expect(bad.text).toContain('Unknown option "sometimes"')
})

test('off in the settings still teaches reading pasted notes', { options: { mode: 'off' } }, async ($, on) => {
  on('prompt.compose', () => ({ sections: ENGINE_SECTIONS }))
  const text = (await rule($)).text

  expect(text).toContain('only when the user asks')
  expect(text).toContain('Annotations on the artifact above:')
})
