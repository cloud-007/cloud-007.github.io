import {
  slides,
  chapters,
  applicationSteps,
  xtreme,
  number,
  links,
  origin,
  name,
  subtitle,
  terms,
  dates,
  docs,
  routes,
  isPoll,
} from './slides.js'
export const esc = (v) =>
  String(v ?? '').replace(
    /[<>&"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
export const pad = (x) => String(x).padStart(2, '0')
export const btn = (act, text, val = '', cl = '', attrs = '') =>
  `<button type="button" class="${cl}" data-action="${act}" data-value="${esc(val)}" ${attrs}>${text}</button>`
const paths = {
  sidebar: 'M3 4h18v16H3zM15 4v16',
  prev: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  full: 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  close: 'M5 5l14 14M5 19L19 5',
  external: 'M6 18 18 6H7m11 1v10',
  save: 'M6 4h12v17l-6-4-6 4z',
  link: 'M9 15l6-6m-4-2 2-2a4.24 4.24 0 0 1 6 6l-2 2m-4 4-2 2a4.24 4.24 0 0 1-6-6l2-2',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
  play: 'M7 4v16l12-8z',
  pause: 'M8 5v14M16 5v14',
  reset: 'M4 11a8 8 0 1 1 2 7M4 4v7h7',
  qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m-7 4h3m4 0h.1M21 14h.1',
  live: 'M3 5h18v13H3zM9 21h6',
  qa: 'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',
  guide: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  up: 'M5 15l7-7 7 7',
  more: 'M5 12h.2M12 12h.2M19 12h.2',
  check: 'M4 12l5 5L20 6',
  download: 'M5 20h14M12 3v12m-5-5 5 5 5-5',
}
export const icon = (k) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k === 'more' ? 4 : 1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
export const tool = (a, i, label, val = '', cl = '') =>
  btn(a, icon(i), val, 'tool ' + cl, `aria-label="${label}" title="${label}"`)
export const link = (k, caption = links[k][0]) =>
  `<a href="${links[k][1]}" target="_blank" rel="noopener noreferrer">${caption} ${icon('external')}</a>`
export const resources = (keys, labels = {}) =>
  keys.length ? `<div class="refs">${keys.map((k) => link(k, labels[k])).join('')}</div>` : ''
const slideLabels = {
  hsc: 'HSC example',
  year: 'One year',
  bd: 'Bangladesh',
  elig: 'DAAD entry',
  prep: 'Studienkolleg',
  apply: 'University example',
  season: 'DAAD process',
  bsc: 'Saarland B.Sc.',
  costs: 'DAAD costs',
  settle: 'Registration',
  daad: 'DAAD',
  cs: 'Paderborn CS',
  portfolio: 'Explore my portfolio',
}
export const qr = (where = 'join') =>
  `<a class="scan" href="${origin}/${where}" target="_blank" rel="noopener"><img src="./${where}.svg" alt="Scan to open ${where === 'join' ? 'the live session' : 'the student guide'}"><span>${where === 'join' ? 'Join live' : 'Get the guide'}<b>mazhar-talks.vercel.app/${where}</b></span></a>`
export const identity = `<span class="signature">Choices,<br>Challenges<br><em>&amp; Opportunities</em></span>`
const photo = `<img class="portrait" src="./portrait.webp" alt="${name}">`
const label = (t) => `<div class="over">${t}</div>`
const group = (arr, cl = 'rows') =>
  `<div class="${cl}">${arr.map(([k, t, d]) => `<div><strong>${k}</strong><span>${t}</span>${d ? `<p>${d}</p>` : ''}</div>`).join('')}</div>`
const stats = (value, label, text) => `<div><b>${value}</b><strong>${label}</strong><p>${text}</p></div>`
export function results(s, v, canVote = false, show = false) {
  return `<div class="answers${show ? ' measured' : ''}">${s.opts
    .map((opt, i) => {
      const pct = v.count ? Math.round((v.totals?.[i] * 100) / v.count) : 0
      const choice = v.choice === i
      const body = `<span class="key">${choice ? icon('check') : 'ABCDEF'[i]}</span><span class="option">${opt}</span>${show ? `<b>${pct}%</b><i style="width:${pct}%"></i>` : ''}`
      return canVote
        ? btn('vote', body, i, choice ? 'chosen' : '', `aria-pressed="${choice}"`)
        : `<div class="${choice ? 'chosen' : ''}">${body}</div>`
    })
    .join('')}</div>`
}
export const pollLabel = (v) =>
  v.phase === 'revealed' ? 'Results' : v.phase === 'closed' ? 'Voting closed' : 'Voting open'
function question(s, v, replay) {
  const reveal = v.phase === 'revealed'
  const left = `<div>${label(replay ? 'Audience question' : pollLabel(v) + ' &nbsp; / &nbsp; ' + v.count + (v.count === 1 ? ' response' : ' responses'))}${s.context ? `<p>${s.context}</p>` : ''}<h1>${s.title}</h1>${!replay ? `<div class="pollurl">mazhar-talks.vercel.app/join</div>` : ''}</div>`
  if (s.guess)
    return (
      left +
      `<div class="guess">${reveal ? `<strong>879 <em>days</em></strong><p>2 May 2024 to 28 September 2026</p>${v.stats ? `<p>Average guess ${v.stats.average} · Closest ${v.stats.closest}</p>` : ''}` : `<strong>?</strong><p>From the old visa waiting list to landing in Frankfurt.</p>`}</div>`
    )
  return left + results(s, v, false, !replay && reveal)
}
const calendar = (season, month, apply, sel) =>
  `<div><h2>${season}</h2><p>Starts in <b>${month}</b></p><div class="months">${[...'JFMAMJJASOND'].map((m, i) => `<span class="${sel.includes(i) ? 'marked' : ''}">${m}</span>`).join('')}</div>Typical application window<strong>${apply}</strong></div>`
function content(s, v, replay) {
  const accents = {
    contests: 'IEEEXtreme',
    hackathon: 'champion',
    outcome: 'agenda',
    roadmap: 'Germany',
    'first-contest': 'Codeforces Expert',
    match: 'requirements?',
    submit: 'applied?',
    enrol: 'enrolment',
    action: 'seven days',
    eligibility: 'Bachelor’s',
    masters: 'master’s',
    career: 'LII Lab',
    germany: 'Germany',
    duration: '879 days',
    intakes: 'intake',
    dhaka: 'student visa',
    correction: 'wrong grading sheet.',
  }
  const accent = accents[s.id]
  const h = `<h1>${accent ? s.title.replace(accent, `<em>${accent}</em>`) : s.title}</h1>`
  if (isPoll(s)) return question(s, v, replay)
  switch (s.id) {
    case 'welcome':
      return `<div class="intro"><h1>${identity}</h1><p>${subtitle}</p>${qr()}</div><div class="bio">${photo}<h2>${name}</h2><div class="roles"><p>M.Sc. Computer Science, Paderborn University</p><p>Former Senior Software Engineer, LII Lab</p><p>Former Chair, IEEE Computer Society LU Student Branch Chapter</p></div></div>`
    case 'outcome':
      return `<div class="agendaIntro">${label('In Bangla · English slides')}${h}<p>Your goal today is to pick one programme, find its deadline and write a question for admissions.</p></div>
        <ol class="agendaList">${['From life at LU to software engineering', 'Why I chose Germany and how I got there', 'How to apply, from search to student visa', 'What changes for a bachelor’s or master’s', 'Your seven-day plan and Q&A'].map((topic, i) => `<li><b>${pad(i + 1)}</b>${topic}</li>`).join('')}</ol>`
    case 'roadmap':
      return (
        h +
        `<ol class="roadmapList">${applicationSteps.map(([step, line], i) => `<li><b>${pad(i + 1)}</b><div><h2>${step}</h2><p>${line}</p></div></li>`).join('')}</ol>`
      )
    case 'first-contest':
      return `<div>${h}${group(
        [
          ['Sep 2018', 'I started CSE at Leading University.'],
          ['Apr 2019', 'My first inter-university contest at LICT SUST TechFest'],

          ['2020', 'Google Code Jam qualification and my first IEEEXtreme'],
          ['Apr 2021', 'Codeforces Expert · rated 1,603'],
        ],
        'rail',
      )}</div><img class="campus" src="./lu.webp" alt="Leading University entrance and academic buildings in Sylhet">`
    case 'contests':
      return (
        h +
        `<div class="figures">${xtreme.map(([year, edition, team, bd, world]) => stats(bd, 'in Bangladesh', world + ' worldwide<br>' + year + ' · ' + edition + ' · ' + team)).join('')}</div>
      <div class="evidence"><img src="./xtreme.png" alt="IEEEXtreme"><p>Each contest lasted 24 hours. After each round, pick one problem you missed and solve it with a teammate.</p></div>`
      )
    case 'hackathon':
      return `<div>${label('October 2023 · LU CSE Carnival Chapter 2')}${h}<p>Our two-person team, <b>LU OVREAM</b>, built Reachout in 24 hours.</p><h2>One working feature</h2><p>A user could find a consultant and start a chat. What could your team demo in a day?</p></div><img class="campus" src="./hackathon.webp" alt="LU OVREAM’s National Hackathon champion certificate">`
    case 'clubs':
      return (
        h +
        group(
          [
            [
              '<img src="./ieee.png" alt="IEEE Computer Society LU chapter">',
              'IEEE Computer Society',
              'Former Chair',
              'Technical training, contests and chapter handover',
            ],
            [
              '<img src="./lucc.webp" alt="LUCC">',
              'Leading University Computer Club',
              'ACM Coordinator',
              'Mentoring juniors and preparing teams for contests',
            ],
            [
              '<img src="./lusc.jpg" alt="LUSC">',
              'Leading University Sports Club',
              'Joint General Secretary',
              'Team coordination and interdepartment tournaments',
            ],
          ].map(([img, club, role, task]) => [img, club, `<b>${role}</b>${task}`]),
          'columns orgs',
        )
      )
    case 'career':
      return (
        `<div class="rowtitle">${h}<img src="./liilab.png" alt="LII Lab"></div>` +
        group(
          [
            ['Nov–Dec 2022', 'Probation', 'Two months learning the product and joining the mobile team.'],
            [
              '2023–2024',
              'Software Engineer',
              'Two years building Flutter apps and Python APIs with Django.',
            ],
            [
              'Jan 2025 – Apr 2026',
              'Senior Software Engineer',
              'Sixteen months leading engineers, reviewing code and coordinating releases.',
            ],
          ],
          'columns phases',
        ) +
        `<p class="byline"><b>93+ production releases</b> across Android, iOS and web</p>`
      )
    case 'germany':
      return `<div>${h}<h2>Why study again?</h2><p>I wanted to understand the architecture and networks behind the software I built.</p><h2>Why Germany?</h2><p>Many German public universities charge little or no tuition. I was also expecting an embassy email soon.</p></div><img class="campus" src="./pb.webp" alt="Paderborn University campus">`
    case 'correction':
      return `<div>${h}<p>I contacted Paderborn again with the correct sheet to support my appeal.</p></div><div class="admitted">${label('2 July 2026')}<h2>Admitted.</h2><p>M.Sc. Computer Science<br>17 days after the rejection</p></div>`
    case 'arrival':
      return (
        h +
        `<p>My move to Germany &nbsp; / &nbsp; 2026</p><div class="dategrid">${group(dates.slice(4, 9), 'rail') + group(dates.slice(9), 'rail')}</div>`
      )
    case 'duration':
      return (
        h +
        `<div class="bar" aria-label="831, 20 and 28 days"><i></i><i></i><i></i></div><div class="figures">${stats('831', 'Before submission', '2 May 2024 – 11 Aug 2026') + stats('20', 'Until passport return', '11–31 Aug 2026') + stats('28', 'Until Frankfurt', '31 Aug – 28 Sep 2026')}</div><p>Days on my own timeline under the previous system.</p>`
      )
    case 'eligibility':
      return (
        h +
        group(
          [
            [
              'In semester one',
              'Check your HSC',
              'Enter your actual results in DAAD. Count only completed study.',
            ],
            [
              'After a year',
              'Check again',
              'One successful full-time year in science at a recognised university may open related subjects.',
            ],
            [
              'If you need preparation',
              'Check Studienkolleg',
              'Ask about German, the entrance test and the final assessment.',
            ],
          ],
          'columns',
        ) +
        '<p>Ask separately about credit transfer. You may still need to start in semester one.</p>'
      )
    case 'masters':
      return (
        h +
        group(
          [
            [
              'Final year',
              'Can I submit interim results?',
              'Check whether an interim transcript from Bangladesh is accepted and when your final certificate is due.',
            ],
            [
              'Already graduated',
              'Does my degree match?',
              'Map modules and credits. Check the minimum grade, language proof and any tests.',
            ],
          ],
          'columns',
        ) +
        '<p>For uni-assist, check the minimum CGPA needed to earn your degree on your grading sheet.</p>'
      )
    case 'search':
      return (
        h +
        group(
          [
            [
              '01',
              'Set your filters',
              'Try Computer Science, English and winter entry. Choose your degree level.',
            ],
            [
              '02',
              'Compare places',
              'Check the city, tuition, semester contribution and admission restrictions.',
            ],
            [
              '03',
              'Save three links',
              'Open the department pages. Save each link with its intake and application deadline.',
            ],
          ],
          'columns phases',
        )
      )
    case 'words':
      return `<div class="definition">${label('Glossary &nbsp; / &nbsp; ' + pad(v.term + 1) + ' of ' + terms.length)}<h1>${terms[v.term][0]}</h1><p>${terms[v.term][1]}</p></div><div class="lexicon">${terms.map(([t], i) => btn('term', t, i, i === v.term ? 'active' : '')).join('')}</div>`
    case 'match':
      return (
        h +
        group([
          [
            'Academics',
            'Which qualifications and subjects does the programme require? Match each to your records.',
          ],
          ['Language', 'Which tests, scores and certificates will the university accept?'],
          ['Cost', 'Check non-EU tuition, the semester contribution and local living costs.'],
        ]) +
        '<p><b>Example</b> &nbsp; Saarland’s English Computer Science B.Sc. starts in winter. Would that fit your calendar?</p>'
      )
    case 'intakes':
      return (
        h +
        `<div class="cal">${calendar('Wintersemester', 'Sep / Oct', 'Early May – mid July', [4, 5, 6])}${calendar('Sommersemester', 'Mar / Apr', 'Early Dec – mid January', [11, 0])}</div><p>Start preparing months ahead. Some courses admit once a year. Check your programme’s dates.</p>`
      )
    case 'routes':
      return (
        h +
        group(
          routes.map(([a, b, c]) => [a, b, icon('next') + c]),
          'flow',
        ) +
        `<p>Follow the programme’s instructions. The university decides who gets in.</p>`
      )
    case 'documents':
      return (
        h +
        `<div class="doclist">${docs.map((d, i) => `<span><b>${pad(i + 1)}</b>${d}</span>`).join('')}</div><p>Tick items in My guide. Check the minimum CGPA to graduate on your grading sheet.</p>`
      )
    case 'submit':
      return (
        h +
        group(
          [
            [
              'Before',
              'Review the file',
              'Check the programme, semester, applicant category and every attachment.',
            ],
            [
              'Submit',
              'Complete each step',
              'Pay any required fee. For a VPD, also apply to the university by its deadline.',
            ],
            [
              'After',
              'Save the receipt',
              'Keep the reference number and a copy of your file. Check your portal and email.',
            ],
          ],
          'columns',
        ) +
        '<p>Look for a submission confirmation after uploading your files.</p>'
      )
    case 'decision':
      return (
        h +
        group(
          [
            [
              'Offer',
              'Accept on time',
              'Save the offer letter. Find the acceptance and enrolment deadlines.',
            ],
            [
              'Conditional offer',
              'Check what is missing',
              'List each condition, the evidence you need and when it is due.',
            ],
            [
              'Refusal',
              'Read the reasons',
              'Compare your file with the decision. Follow the stated review procedure and deadline.',
            ],
          ],
          'columns',
        ) +
        '<p>The university issues the offer letter after reviewing your application.</p>'
      )
    case 'dhaka':
      return (
        h +
        group(
          [
            [
              'My route',
              'The old waiting list',
              'I registered in May 2024 and waited for an email requesting documents.',
            ],
            [
              'Since mid-Nov 2026',
              'Consular Services Portal',
              'All student visa applicants need valid admission to register and upload their file.',
            ],
          ],
          'columns',
        ) +
        `<p>Old list closed. Still without an appointment? Register in CSP with your documents.</p>`
      )
    case 'funds':
      return (
        h +
        group([
          ['Scholarship', 'Check what the award letter covers and whether the embassy accepts it.'],
          ['Sponsor', 'Check whether a sponsor in Germany can provide a formal declaration of commitment.'],
          [
            'Blocked account',
            'Check the current minimum balance and monthly limit before transferring money.',
          ],
        ]) +
        '<p>Use the German Embassy Dhaka checklist for acceptable evidence.</p>'
      )
    case 'enrol':
      return (
        h +
        group(
          [
            [
              'After the offer',
              'Check enrolment dates',
              'Follow the university’s instructions for documents, insurance and semester fees.',
            ],
            [
              'Before travel',
              'Confirm your arrival',
              'Check visa validity and housing. Ask about late arrival if there is a delay.',
            ],
            [
              'In Germany',
              'Register locally',
              'Register your address and contact the local immigration office about your residence permit.',
            ],
          ],
          'columns',
        ) +
        '<p>Enrolment can overlap with the visa process. Check both deadlines early.</p>'
      )
    case 'online':
      return (
        h +
        group(
          [
            ['01', 'Register in CSP', 'Use your valid admission letter and answer the study questionnaire.'],
            [
              '02',
              'Submit online',
              'Upload all required evidence. Respond to requests during preliminary review.',
            ],
            [
              '03',
              'Book with VFS',
              'Wait for successful preliminary review, then follow the booking instructions.',
            ],
          ],
          'columns phases',
        ) +
        `<p>The embassy cannot yet predict the total wait.</p>`
      )
    case 'vfs':
      return (
        h +
        group([
          ['Bring', 'Passport, photo, signed forms, admission, education and language evidence.'],
          ['Prepare', 'CV, motivation, funding, insurance, fees, originals and translations.'],
          ['At VFS', 'Submit documents and biometrics. VFS sends the file to the embassy.'],
          [
            'Decision',
            'Watch for follow-up requests. The embassy decides and VFS contacts you for passport return.',
          ],
        ])
      )
    case 'action':
      return `<div>${h}${group(
        [
          ['Today', 'Pick a route in My guide and save one programme link.'],
          ['By day 3', 'Check its deadline and list missing evidence.'],
          ['By day 7', 'Compare three programmes. Send one specific question to admissions.'],
        ],
        'rail',
      )}</div>${qr('resources')}`
    case 'questions': {
      const pin = v.questions.find((q) => q.id === v.pin && q.status === 'approved')
      return pin
        ? `<div class="pinned">${label('Q&A &nbsp; / &nbsp; Pinned question &nbsp; / &nbsp; ' + pin.up + (pin.up === 1 ? ' upvote' : ' upvotes'))}<blockquote dir="auto" class="${pin.text.length > 95 ? 'long' : ''}">${esc(pin.text)}</blockquote></div>`
        : `<div>${h}<p>Ask in Bangla or English.</p><p>Open Q&amp;A to ask a question or upvote one.</p></div>${qr()}`
    }
    case 'thanks':
      return `<div class="finish">${h}<h2>${name}</h2>${resources(s.links)}${qr('resources')}</div>${photo}`
  }
}
export function canvas(s, v, replay = false) {
  const bigQR = v.qr && !replay
  const dark = [
    'welcome',
    'contests',
    'return',
    'days',
    'correction',
    'duration',
    'roadmap',
    'words',
    'dhaka',
    'questions',
    'thanks',
  ].includes(s.id)
  const cl = bigQR
    ? 'qrwall'
    : s.id +
      ' ' +
      (isPoll(s) ? 'poll ' : '') +
      (['first-contest', 'germany', 'hackathon'].includes(s.id) ? 'photo' : '')
  const step = applicationSteps.findIndex(([, , , ids]) => ids.includes(s.id))
  const stamp =
    s.id === 'welcome' || s.id === 'thanks'
      ? 'LU Alumni Series · 02'
      : step >= 0
        ? `Step ${step + 1} of ${applicationSteps.length} · ${applicationSteps[step][0]}`
        : chapters[s.chapter]
  const palette = bigQR
    ? ''
    : {
        semester: 'cobalt',
        outcome: 'ice',
        match: 'ice',
        enrol: 'ice',
        action: 'cobalt',
        practice: 'ice',
        days: 'cobalt',
        rejected: 'ice',
        questions: 'cobalt',
        eligibility: 'ice',
        intakes: 'ice',
        decision: 'ice',
      }[s.id] || ''
  const track = chapters
    .map((_, i) => `<i class="${i === s.chapter ? 'current' : i < s.chapter ? 'past' : ''}"></i>`)
    .join('')
  return `<article class="page ${palette} ${dark || bigQR ? 'night' : ''} ${cl}" data-slide="${s.id}"><header><span><img src="./icon.svg" alt="">${stamp}</span>${s.id === 'welcome' && !bigQR ? '<span class="hosts">IEEE Computer Society · Leading University</span>' : ''}<span class="folio"><span class="track" aria-hidden="true">${track}</span><b>${pad(number(s.id))}</b> / ${slides.length}</span></header><section>${bigQR ? qr(['thanks', 'action'].includes(s.id) ? 'resources' : 'join') : content(s, v, replay)}</section>${!bigQR && s.id !== 'thanks' ? resources(s.links, slideLabels) : ''}</article>`
}
