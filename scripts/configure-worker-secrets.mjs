import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { readFile } from 'node:fs/promises'

const data = JSON.parse(await readFile(new URL('../polar-products.json', import.meta.url), 'utf8'))
const secretMap = new Map()
for (const item of data.products || []) {
  const key = `STRIX_BUZZ_CHECKOUT_${item.plan.toUpperCase()}_${item.billing.toUpperCase()}`
  secretMap.set(key, item.checkoutUrl)
}
secretMap.set('STRIX_BUZZ_ACCESS_TOKEN', randomBytes(32).toString('base64url'))

for (const [name, value] of secretMap.entries()) {
  execFileSync('npx', ['wrangler', 'secret', 'put', name], {
    env: process.env,
    input: `${value}\n`,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  console.log(`${name} configured`)
}
