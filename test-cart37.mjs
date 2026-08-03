import { spawn } from 'node:child_process'

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpa', '--no-sandbox',
  '--remote-debugging-port=9257',
  '--user-data-dir=/tmp/chrome-cart-test37',
  'about:blank'
], { stdio: ['ignore', 'pipe', 'pipe'] })

await new Promise(r => setTimeout(r, 3000))
const targets = await fetch('http://127.0.0.1:9256/json/list').then(r => r.json())
const page = targets.find(t => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })

let id = 0
const pending = new Map()
const logs = []
ws.onmessage = (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id) }
  if (msg.method === 'Runtime.consoleAPICalled') {
    logs.push('[' + msg.params.type + '] ' + msg.params.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0,300))
  }
}
const call = (method, params = {}) => new Promise((resolve) => {
  const mid = ++id
  pending.set(mid, resolve)
  ws.send(JSON.stringify({ id: mid, method, params }))
}
await call('Page.enable')
await call('Runtime.enable')
async function evalJS(expr) {
  const r = await call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })
  if (r.result?.exceptionDetails) return 'EXC:' + JSON.stringify(r.result.exceptionDetails).slice(0,200)
  return r.result?.result?.value
}
async function goto(url) {
  await call('Page.navigate', { url })
  await new Promise(r => setTimeout(r, 6000))
}

const product = 'http://localhost:3001/products/4444-copia-1785384860797-copia-1785533683895-copia-1785533721748'
await goto(product)
await new Promise(r => setTimeout(r, 2000))

await evalJS(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Agregar al carrito')); if(b){b.click();return 'ok'} return 'nobtn' })()`)
await new Promise(r => setTimeout(r, 1500))

console.log('--- useCart logs ---')
console.log(logs.filter(l => l.includes('useCart')).join('\n'))
console.log('--- all console ---')
console.log(logs.join('\n'))

ws.close(); chrome.kill()
