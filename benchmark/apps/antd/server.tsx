import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs'
import { renderToString } from 'react-dom/server'

import { App } from './App.js'
import { type ServerRender } from '../shared/render.js'

/** The SSR that antd documents: its style engine renders into a cache and the styles are extracted to the `<head>`. */
export function render(): ServerRender {
  const cache = createCache()
  const html = renderToString(
    <StyleProvider cache={cache}>
      <App />
    </StyleProvider>,
  )
  return { html, head: extractStyle(cache) }
}
