// Run with Storybook on localhost:6006. AI review is opt-in; screenshots stay in tmp.
import { execFile } from 'node:child_process'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { setTimeout as delay } from 'node:timers/promises'

const run = promisify(execFile)
const base = 'http://localhost:6006'
const out = await mkdtemp(join(tmpdir(), 'bloom-judges-'))
console.log(out)
const args = process.argv.slice(2)
const filter = args.filter(arg => !arg.startsWith('--'))
const index = await (await fetch(`${base}/index.json`)).json()
const groups = Object.groupBy(Object.values(index.entries).filter(e => e.type === 'story'), e => e.id.split('--')[0].replace(/^primitives-/, ''))
const queue = filter.length ? [...new Set(filter)] : Object.keys(groups)
const requested = [...queue]
if (!queue.length || queue.some(name => !Object.hasOwn(groups, name) || !/^[a-z-]+$/.test(name))) throw Error('Unknown component')

// One representative interaction per family. All stories get a separate resting-state audit.
const passive = new Set(['avatar', 'progress', 'card', 'separator', 'label'])
const variants = { avatar: 'group', checkbox: 'default', 'date-field': 'with-value', select: 'multiple', switch: 'states', toggle: 'states' }
const targets = {
  checkbox: '#checkbox-terms', 'date-picker': '[aria-label="Open calendar"]',
  'rating-group': '[data-rating-group-item]:last-child', slider: '[role=slider]',
  'radio-group': '[role=radio]', 'scroll-area': '[data-scroll-area-viewport]',
  tabs: '[role=tab]:not([aria-selected=true])', switch: '[role=switch][aria-checked=true]',
}
const keys = {
  'date-field': 'ArrowUp', 'pin-input': '5', input: 'a', textarea: 'a', combobox: 'ArrowDown',
  'radio-group': 'ArrowDown', 'rating-group': 'ArrowRight', slider: 'ArrowRight',
  'scroll-area': 'PageDown', tabs: 'ArrowRight', 'toggle-group': 'ArrowRight',
  checkbox: 'Space', switch: 'Space', toggle: 'Space', tooltip: 'Escape', 'link-preview': 'Escape',
}

async function review(name, browser) {
  const dir = join(out, name)
  await mkdir(dir)
  const stories = groups[name]
  const sample = stories.find(s => s.id.endsWith(`--${variants[name] ?? 'default'}`)) ?? stories[0]
  const audit = {}
  const images = []
  async function capture(label, wait = 280) {
    await delay(wait)
    const path = join(dir, `${label}.png`)
    await browser('screenshot', path)
    images.push(path)
  }
  for (const { id } of stories) {
    await browser('mouse', 'move', '518', '498')
    await browser('open', `${base}/iframe.html?id=${id}&viewMode=story`)
    await browser('wait', '#storybook-root > *', '--state', 'attached', '--timeout', '8000')
    await browser('eval', 'document.fonts.ready.then(() => true)')
    // Do not sample partially transparent text during entrance transitions.
    await browser('eval', 'Promise.allSettled(document.getAnimations().filter(a => a.effect?.getTiming().iterations !== Infinity).map(a => a.finished)).then(() => true)')
    const result = await browser('a11y', '--selector', '#storybook-root')
    audit[id] = result.violations.map(v => v.id)
    await writeFile(join(dir, `${id}.json`), JSON.stringify(result.violations, null, 2))
    if (id !== sample.id) continue
    await capture('rest')
    if (passive.has(name)) continue
    const selector = targets[name] ?? 'button:not(:disabled),input:not([type=hidden]),textarea,a[href],[tabindex="0"]'
    const found = await browser('eval', `(() => {
      const target = document.querySelector('#storybook-root').querySelector(${JSON.stringify(selector)})
      if (!target) return false
      target.dataset.reviewTarget = 'true'
      return true
    })()`)
    if (!found.result) throw Error(`Missing target: ${selector}`)
    await browser('hover', '[data-review-target]')
    await capture('hover', 850)
    await browser('mouse', 'move', '518', '498')
    await browser('press', 'Tab')
    if (name === 'date-picker') {
      for (let n = 0; n < 6; n++) {
        if ((await browser('eval', 'document.activeElement.matches("[data-review-target]")')).result) break
        await browser('press', 'Tab')
      }
    }
    await capture('keyboard', 450)
    await browser('press', keys[name] ?? 'Enter')
    await capture('after-key', 400)
  }
  await writeFile(join(dir, 'audit.json'), JSON.stringify(audit, null, 2))
  const failures = Object.entries(audit).filter(([, v]) => v.length)
  const status = `${name}: ${stories.length} stories, ${failures.length} with axe findings`
  console.log(status)
  if (failures.length) process.exitCode = 1
  if (!args.includes('--judge')) return
  const prompt = `You are the independent Bloom visual judge for ${sample.id} ONLY. Images in order: ${images.length === 1 ? 'passive rest only' : `rest, pointer hover, first keyboard focus (may be a different target), after ${keys[name] ?? 'Enter'}`}. Axe findings across this family: ${JSON.stringify(failures)}. Judge state clarity, predictive hover vs committed state, visible focus, outdoor legibility for farmers, restrained identity, 2px control borders vs 1px passive surfaces. Do not infer motion or unseen states. Return PASS, REVIEW or BLOCK then up to two specific evidence-based observations with fixes. Max 75 words. No tools.`
  const judge = run('pi', ['-p', '--no-session', '--no-context-files', '--no-tools', '--thinking', 'low', ...images.map(path => `@${path}`), prompt], { timeout: 120000 })
  judge.child.stdin.end()
  const { stdout } = await judge
  if (!/^(PASS|REVIEW|BLOCK)\b/.test(stdout.trim())) throw Error('Missing judge verdict')
  await writeFile(join(dir, 'review.md'), stdout.trim())
  console.log(name, stdout.split('\n')[0])
}

async function worker(i) {
  const session = `bloom-judge-${process.pid}-${i}`
  async function browser(...commands) {
    const { stdout } = await run('agent-browser', ['--session', session, '--json', ...commands], { timeout: 25000, maxBuffer: 8e6 })
    const response = JSON.parse(stdout)
    if (!response.success) throw Error(response.error)
    return response.data
  }
  try {
    // Headless Chromium can dispatch pointer events with (hover: none).
    // Tailwind would then skip every hover rule, giving false negatives.
    await browser('--args', '--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2', 'open', 'about:blank')
    await browser('set', 'viewport', '520', '500')
    if (!(await browser('eval', 'matchMedia("(hover:hover) and (pointer:fine)").matches')).result) {
      throw Error('A fine pointer with hover support is required')
    }
    while (queue.length) {
      const name = queue.shift()
      try { await review(name, browser) }
      catch (error) { console.error(name, error.message.slice(0, 250)); process.exitCode = 1 }
    }
  } finally { await browser('close') }
}
await Promise.all(Array.from({ length: Math.min(4, queue.length) }, (_, i) => worker(i)))

// Keep model recommendations advisory; fail only on runner errors or axe violations.
const report = ['# Bloom interaction review', 'Axe scans cover resting stories only. Visual verdicts sample one story per component.']
for (const name of requested) {
  report.push(`## ${name}`)
  const read = file => readFile(join(out, name, file), 'utf8').catch(() => '')
  const audit = await read('audit.json')
  if (!audit) { report.push('Incomplete capture.'); continue }
  const scans = Object.entries(JSON.parse(audit))
  const failed = scans.filter(([, ids]) => ids.length)
  report.push(`${scans.length} stories scanned; ${failed.length} with findings.`)
  for (const [id, ids] of failed) report.push(`[${id}](${name}/${id}.json): ${ids.join(', ')}`)
  if (args.includes('--judge')) report.push(await read('review.md') || 'No verdict.')
  const states = passive.has(name) ? ['rest'] : ['rest', 'hover', 'keyboard', 'after-key']
  report.push(states.map(state => `[${state}](${name}/${state}.png)`).join(' · '))
}
await writeFile(join(out, 'report.md'), report.join('\n\n') + '\n')
