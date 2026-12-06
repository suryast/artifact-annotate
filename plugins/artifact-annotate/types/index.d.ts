export type Mode = 'review' | 'always' | 'off'

declare module 'claude-code' {
  interface PluginState {
    'artifact-annotate': { mode: Mode | null }
  }
}
