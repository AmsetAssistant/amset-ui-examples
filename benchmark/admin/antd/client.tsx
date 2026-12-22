import { App } from './App.js'
import { hydrate } from '../../apps/shared/hydrate.js'
// The reset the library ships and documents as optional: without it the page keeps the margin of the browser around
// a layout that fills the window.
import 'antd/dist/reset.css'
import '../shared/layout.css'

hydrate(<App />)
