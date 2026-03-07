import { mount } from 'svelte'
import { e25d } from 'e25d'
import './app.css'
import App from './App.svelte'

e25d.storage(e25d.localStorage())

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
