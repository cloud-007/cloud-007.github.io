import {
  studyPaths,
  chaptersAll,
  intakeAdvice,
  fields,
  readChapter,
  recordValue,
  planHTML,
  handbookFile,
  reviewed,
} from './handbook.js'
import {
  resolveSlide,
  applicationSteps,
  byId,
  number,
  links,
  dates,
  docs,
  milestones,
  tracks,
  title,
} from './slides.js'
import { pad, esc, icon, resources, btn } from './render.js'
const memory = new Map()
export function get(k, d = null) {
  let v
  try {
    v = JSON.parse(localStorage.getItem('talks.lu.germany.' + k))
  } catch {}
  if (memory.has(k)) v = memory.get(k)
  if (Array.isArray(d) && !Array.isArray(v)) return d
  return v ?? d
}
export function put(k, v) {
  try {
    localStorage.setItem('talks.lu.germany.' + k, JSON.stringify(v))
    memory.delete(k)
  } catch {
    memory.set(k, v)
  }
  return v
}
export const saves = () => [
  ...new Set(
    get('saved', [])
      .map((x) => resolveSlide(x)?.id)
      .filter(Boolean),
  ),
]
export function saved() {
  return `<h2>Saved slides</h2>${
    saves()
      .map(
        (id) =>
          `<div class="savedrow"><a href="../#${id}">${pad(number(id))} &nbsp; ${byId(id).title}</a>${btn('remove', 'Remove', id, 'quiet')}</div>`,
      )
      .join('') || '<p>Use the bookmark on the slides to save slides here on this device.</p>'
  }`
}
export const checks = () =>
  `<div class="readiness"><progress aria-label="Document readiness" max="${docs.length}" value="${get('checks', []).length}"></progress><strong id="complete">${get('checks', []).length} of ${docs.length} ready</strong></div><div class="checks">${docs.map((d, i) => `<label><input type="checkbox" data-doc="${i}" ${get('checks', []).includes(i) ? 'checked' : ''}>${d}</label>`).join('')}</div>`
const details = (t, body) => `<details><summary>${t}</summary>${body}</details>`
const timeline = (items) => `<dl>${items.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`
const trackId = () => (Object.hasOwn(studyPaths, get('track', 3)) ? +get('track', 3) : 3)
const seasonId = () => +(get('intake') === 'Summer')
const plan = () =>
  intakeAdvice[seasonId()] +
  ' Some courses open once a year or close earlier. Check the programme page for your year.'
const select = (key, label, values, selected, ids = values.map((_, i) => i)) =>
  `<label>${label}<select id="${key}">${ids.map((i) => `<option value="${i}" ${i === selected ? 'selected' : ''}>${values[i]}</option>`).join('')}</select></label>`
const pathPanel = () => {
  const [heading, today, week, source, target] = studyPaths[trackId()]
  return `<h3>${heading}</h3><dl><dt>Today</dt><dd>${today}</dd><dt>This week</dt><dd>${week}</dd></dl>
 <div class="guide-actions">${btn('chapter', 'Read this section ' + icon('next'), target, 'primary')}${resources([source])}</div>`
}
const courseForm = (
  i,
) => `<details class="course" ${i === 0 ? 'open' : ''}><summary>Programme ${i + 1}<span id="course-${i}">${esc(recordValue(get, i, 'programme'))}</span></summary>
<div class="fieldgrid">${fields.map(([key, label, placeholder]) => `<label>${label}<input type="text" ${key === 'url' ? 'inputmode="url"' : ''} data-course="${i}" data-field="${key}" maxlength="${key === 'url' ? 500 : 180}" placeholder="${placeholder}" value="${esc(recordValue(get, i, key))}"></label>`).join('')}</div></details>`
export function guide() {
  return `<section class="guide">
 <div class="guide-head"><div class="supertitle">Applying from Bangladesh</div><h1>My guide to Germany</h1>
 <p>Choose your study path. Save one programme, its deadline and a question for admissions.</p>
 <div class="guide-actions"><a class="openstage primary pdf" href="../${handbookFile}" download>${icon('download')}Download guide PDF</a><span>10 pages · All study routes</span></div></div>
 <details class="process"><summary>How to apply in six steps</summary>
 <ol>${applicationSteps.map(([step, detail, destination], i) => `<li><b>${pad(i + 1)}</b><div><strong>${step}</strong><span>${detail}</span></div>${btn('step', icon('next'), destination, 'tool', 'aria-label="Open guidance for ' + step + '"')}</li>`).join('')}</ol>
 <p>Check your degree requirements before applying. Read about ${btn('chapter', 'bachelor’s entry', 'bachelor', 'quiet')} or ${btn('chapter', 'master’s entry', 'master', 'quiet')}.</p></details>
 <div class="selectors">${select('track', 'Study path', tracks, trackId(), [3, 0, 1, 4, 2])}${select('intake', 'Target semester', ['Winter', 'Summer'], seasonId())}</div>
 <section id="path" aria-live="polite">${pathPanel()}</section>
 <p id="plan">${plan()}</p>
 <div class="jumpguide">${btn('chapter', 'My shortlist', 'shortlist', 'outline')}${btn('chapter', 'Checklist', 'checklist', 'outline')}${btn('chapter', 'Save my plan', 'exportplan', 'outline')}</div>
 <h2>Application handbook</h2><p>Choose a question to see the steps, examples and sources. Checked ${reviewed}.</p>
 ${chaptersAll.map((c, i) => `<details id="${c.id}"><summary><span class="step">${pad(i + 1)}</span>${c.heading}</summary>${readChapter(c)}</details>`).join('')}
 ${details('My journey from LU to Germany', timeline(milestones) + timeline(dates) + resources(['portfolio', 'cf', 'reachout', 'linkedin', 'github']))}
 <h2 id="shortlist" tabindex="-1">My shortlist</h2>
 <p>Use the university’s programme page. If a date is missing, write “ask admissions”. Your entries stay in this browser. Keep passport numbers, financial records and other private details out of your notes.</p>
 ${resources(['daad', 'bsc', 'cs'])}
 ${[0, 1, 2].map(courseForm).join('')}
 <label class="notes">My next action and follow-up date<textarea id="goal" dir="auto" maxlength="1600" placeholder="By Friday I will ask the registrar for the degree grading scale.">${esc(get('goal', ''))}</textarea></label>
 <h2 id="checklist" tabindex="-1">Document checklist</h2><p>Tick only what you have. Requirements vary. For uni-assist, check whether your transcript shows the minimum CGPA to earn the degree.</p>${checks()}${resources(['bd'])}
 <h2 id="exportplan" tabindex="-1">Keep your plan</h2><p>For a personal copy with your entries, checks and saved slides, choose <b>Save as PDF</b> in the print menu. On a shared device, save privately.</p>
 <div class="guide-actions">${btn('print-plan', 'Save my plan as PDF', '', 'primary')}${btn('download', icon('download') + 'Text copy', '', 'outline')}</div>
 <p>The <a download href="../${handbookFile}">full handbook PDF</a> has all routes and a blank worksheet. It contains no personal entries.</p>
 <div id="saved">${saved()}</div><p><a href="../">Open the self-paced replay ${icon('external')}</a></p><small>Campus photography from Leading University and Paderborn University (Besim Mazhiqi).</small></section>`
}
export function keepCourse(t) {
  if (!t.matches('input[data-course]')) return
  const { course, field } = t.dataset
  put('course.' + course + '.' + field, t.value)
  if (field === 'programme') document.getElementById('course-' + course).textContent = t.value
}
export function goToSection(id) {
  const destination = document.getElementById(id)
  if (!destination) return
  if (destination.tagName === 'DETAILS') destination.open = true
  ;(destination.querySelector('summary') || destination).focus({ preventScroll: true })
  destination.scrollIntoView({ block: 'start' })
}
export function preparePlan() {
  if (!document.querySelector('.guide')) return
  let paper = document.getElementById('paper')
  if (!paper) {
    paper = document.createElement('main')
    paper.id = 'paper'
    document.body.append(paper)
  }
  paper.innerHTML = planHTML(get, saves().map(byId))
}
export function download() {
  const data = [
    title,
    'My preparation plan',
    tracks[trackId()],
    ...studyPaths[trackId()].slice(1, 3),
    plan(),
    ...[0, 1, 2].flatMap((i) => [
      '',
      'Programme ' + (i + 1),
      ...fields.map(([key, label]) => label + ' — ' + recordValue(get, i, key)),
    ]),
    '',
    get('goal', ''),
    '',
    ...docs.map((d, i) => (get('checks', []).includes(i) ? '[x] ' : '[ ] ') + d),
    '',
    ...saves().map((id) => new URL('../#' + id, location.href).href + ' ' + byId(id).title),
    '',
    new URL('../' + handbookFile, location.href).href,
    ...Object.values(links).map((a) => a.join('  ')),
  ]
  const anchor = document.createElement('a')
  anchor.href = URL.createObjectURL(new Blob([data.join('\n')], { type: 'text/plain;charset=utf-8' }))
  anchor.download = 'Germany-preparation-plan.txt'
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(anchor.href), 5000)
}
export function updateGuide(t) {
  if (t.id === 'track') {
    put('track', +t.value)
    document.querySelector('#path').innerHTML = pathPanel()
  }
  if (t.id === 'intake') {
    put('intake', +t.value ? 'Summer' : 'Winter')
    document.querySelector('#plan').textContent = plan()
  }
  if (t.hasAttribute('data-doc')) {
    const ids = put(
      'checks',
      [...document.querySelectorAll('[data-doc]:checked')].map((x) => +x.dataset.doc),
    )
    document.querySelector('.readiness progress').value = ids.length
    document.querySelector('#complete').textContent = ids.length + ' of ' + docs.length + ' ready'
  }
}
