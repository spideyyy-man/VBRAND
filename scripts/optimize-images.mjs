import fs from 'node:fs'
const HEAVY = [
  ['arch-concrete', '1484882918957-e9f6567be3c8', 1000],
  ['film-set', '1612544409025-e1f6a56c1152', 1100],
  ['billboard', '1639054515827-41fb52f3058d', 1000],
  ['signage', '1765448806017-cc2c746a0f35', 1000],
  ['paper', '1601662528567-526cd06f6582', 900],
  ['package', '1781157080927-934c869f8889', 1000],
  ['magazine', '1643485839726-c9d4fac1c9bd', 1000],
  ['team', '1752650736677-94fe8cdb9d5c', 1000],
  ['portrait-founder', '1579983880984-a202306861b7', 800],
  ['portrait-glass', '1559433804-f883aa33026a', 800],
  ['sketch', '1501618669935-18b6ecb13d6d', 1000],
  ['device-desk', '1520583457224-aee11bad5112', 1000],
  ['stage-silhouette', '1603126004372-e63e3b53934b', 1000],
  ['portrait-exec', '1587397845856-e6cf49176c70', 800],
]
let total = 0
for (const [slot, id, w] of HEAVY) {
  const url = `https://images.unsplash.com/photo-${id}?w=${w}&q=54&fm=webp&fit=max`
  const res = await fetch(url)
  if (!res.ok) { console.log(slot, 'FAIL', res.status); continue }
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(`public/img/${slot}.webp`, buf)
  total += buf.length
  console.log(`${slot.padEnd(18)} ${String(Math.round(buf.length / 1024)).padStart(4)} kB`)
}
console.log('TOTAL', Math.round(total / 1024), 'kB')
