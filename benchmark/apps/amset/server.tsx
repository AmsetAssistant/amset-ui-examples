import { App } from './App.js'
import { renderPlain, type ServerRender } from '../shared/render.js'

export function render(): ServerRender {
  return renderPlain(<App />)
}
