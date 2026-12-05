declare module 'claude-code' {
  interface PluginState {
    'checkpoint-check': { marker: string }
  }
}

export type CheckpointMarker = string
