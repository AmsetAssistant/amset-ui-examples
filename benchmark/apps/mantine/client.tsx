// The Mantine stylesheets one by one, as its documentation allows: the three global ones, then those of the
// components that others reuse and finally those of each component. They are EXACTLY the ones required by what is in
// the bundle: if one is extra or missing, the benchmark stops (see `mantineStylesAudit`).
import '@mantine/core/styles/baseline.css'
import '@mantine/core/styles/default-css-variables.css'
import '@mantine/core/styles/global.css'
import '@mantine/core/styles/ScrollArea.css'
import '@mantine/core/styles/UnstyledButton.css'
import '@mantine/core/styles/VisuallyHidden.css'
import '@mantine/core/styles/Paper.css'
import '@mantine/core/styles/Popover.css'
import '@mantine/core/styles/CloseButton.css'
import '@mantine/core/styles/Group.css'
import '@mantine/core/styles/Loader.css'
import '@mantine/core/styles/Overlay.css'
import '@mantine/core/styles/ModalBase.css'
import '@mantine/core/styles/Input.css'
import '@mantine/core/styles/Button.css'
import '@mantine/core/styles/Combobox.css'
import '@mantine/core/styles/Modal.css'
import '@mantine/core/styles/NumberInput.css'
import '@mantine/core/styles/Pagination.css'
import '@mantine/core/styles/Table.css'
import '@mantine/core/styles/Text.css'
import '@mantine/core/styles/Title.css'
// @mantine/dates is not split per component: it ships a single stylesheet.
import '@mantine/dates/styles.css'

import { App } from './App.js'
import { hydrate } from '../shared/hydrate.js'
import '../shared/page.css'

hydrate(<App />)
