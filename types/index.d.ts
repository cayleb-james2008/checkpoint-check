declare module 'claude-code' {
  interface PluginState {
    'checkpoint-check': { atis: string | null }
  }
}

export type CheckpointMarker = string | null
