import { App } from './App.js'
import { renderPlain, type ServerRender } from '../../apps/shared/render.js'

export function render(): ServerRender {
  return renderPlain(<App />)
}
