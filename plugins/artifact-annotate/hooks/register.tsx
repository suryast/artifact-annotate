import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Mode } from '../types'

// The session's choice from /annotate; null means "use the setting".
const chosen = atom({ plugin: 'artifact-annotate', key: 'mode' } as const, null)

const MODES: readonly Mode[] = ['review', 'always', 'off']
const DEFAULT_VERDICTS = ['Yes', 'No', 'Explain this to me']
const SECTION_ID = 'artifact-annotate:rule'

const isMode = (v: unknown): v is Mode => typeof v === 'string' && (MODES as readonly string[]).includes(v)

const parseVerdicts = (raw: unknown): string[] => {
  const list = typeof raw === 'string' ? raw.split(',').map(v => v.trim()).filter(Boolean) : []
  return list.length ? list : DEFAULT_VERDICTS
}

const READ_RULE =
  'When the user\'s message holds a block that starts "Annotations on the artifact above:", ' +
  'it is their answers to text they selected in your page: load the artifact-annotate skill ' +
  'and follow its "Reading pasted notes" part.'

const ruleFor = (mode: Mode, verdicts: string[]): string => {
  const custom =
    verdicts.join('|') === DEFAULT_VERDICTS.join('|')
      ? ''
      : ` In the snippet, set VERDICTS to ${JSON.stringify(verdicts)}.`
  const when =
    mode === 'always'
      ? 'When you write any HTML page, whether you publish it as an artifact or save it as a file, add the annotation layer: ' +
        'load the artifact-annotate skill and follow it.'
      : mode === 'review'
        ? 'When you write an HTML page that asks the reader to review, approve, decide on or comment on its content ' +
          '(a plan, proposal, spec, design or code review, draft, findings, change summary), whether you publish it as an ' +
          'artifact or save it as a file, add the annotation layer: ' +
          'load the artifact-annotate skill and follow it. Do this without being asked. Skip it for games, apps, ' +
          'dashboards and visual pieces unless the user asks.'
        : 'Add the annotation layer to an HTML page only when the user asks for it (load the artifact-annotate skill).'

  return `# Annotation layer for HTML pages\n\n${when}${mode === 'off' ? '' : custom} ${READ_RULE}`
}

const describe = (mode: Mode): string =>
  mode === 'always'
    ? 'on for every HTML page'
    : mode === 'review'
      ? 'on for review pages'
      : 'off (added only when you ask)'

async function current($: EngineInterface, configured: Mode): Promise<Mode> {
  return (await read($, chosen)) ?? configured
}

export const register: Register = (on, options) => {
  const configured: Mode = isMode(options.mode) ? options.mode : 'review'
  const verdicts = parseVerdicts(options.verdicts)

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'annotate',
      description: 'Annotation layer for review pages: /annotate [on|off|always|review|reset]; no argument toggles it',
    })

    return next(e)
  })

  on('prompt.compose', async ($, e, next) => {
    const composed = await next(e)
    const mode = await current($, configured)
    const sections = composed.sections.filter(s => s.id !== SECTION_ID)

    return { sections: [...sections, { id: SECTION_ID, text: ruleFor(mode, verdicts), scope: 'session' as const }] }
  })

  on('command.run', { command: 'annotate' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    const was = await current($, configured)
    let next: Mode | null
    if (arg === '') next = was === 'off' ? (configured === 'off' ? 'review' : configured) : 'off'
    else if (arg === 'on') next = configured === 'off' ? 'review' : configured
    else if (arg === 'reset') next = null
    else if (arg === 'status') next = was
    else if (isMode(arg)) next = arg
    else return { text: `Unknown option "${arg}". Use /annotate on, off, always, review, reset or status.`, isTextDisplayOnly: true }

    if (arg === 'status') return { text: `Annotation layer: ${describe(was)}.`, isTextDisplayOnly: true }

    await update($, chosen, () => next)
    const now = next ?? configured
    const how = next === null ? 'back to your setting' : 'for this session'

    return {
      text: `Annotation layer: ${describe(now)}, ${how}.`,
      context: [`The user ran /annotate. From now on in this session: ${ruleFor(now, verdicts).replace(/^# .*\n\n/, '')}`],
      isTextDisplayOnly: true,
    }
  })
}
