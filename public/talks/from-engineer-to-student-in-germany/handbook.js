// The interactive guide and both PDF formats use the same reviewed content.
import { links, terms, name, docs, applicationSteps } from './slides.js'
import { esc, pad } from './render.js'

export const reviewed = '18 December 2026'
export const handbookFile = 'Germany-study-guide.pdf'
export const studyPaths = {
  0: [
    'Starting a bachelor’s in Germany',
    'Use the DAAD admission database with your actual Higher Secondary Certificate (HSC) result and completed study. Do not count your first semester as a completed year.',
    'Ask your target university which entry route applies now and what would change after a successful year.',
    'elig',
    'bachelor',
  ],
  1: [
    'Finishing my bachelor’s',
    'Check whether this master’s accepts an interim transcript from Bangladesh. Find the deadline for the final certificate before you pay.',
    'Ask your registrar for a transcript, expected completion date and the minimum CGPA to earn the degree.',
    'rules',
    'master',
  ],
  4: [
    'Applying after graduation',
    'Compare your degree, grades and modules against one master’s programme. Record any missing credits or tests.',
    'Request official grading rules and course descriptions. Confirm the application portal and deadline for your intake.',
    'cs',
    'master',
  ],
  2: [
    'Exploring a doctorate',
    'Look for a research group and read its latest papers. Check whether the opening requires a supervisor or a structured programme application.',
    'Prepare a short research question and check the funding deadline. The taught-degree routes below cover bachelor’s and master’s study.',
    'research',
    'searching',
  ],
  3: [
    'Which route fits me?',
    'For a first degree in Germany, choose Bachelor’s. If you want a master’s, choose final year while your degree is pending, or graduate once you have finished.',
    'Choose one subject you would like to study. Look up a real programme and keep its official page below.',
    'daad',
    'searching',
  ],
}
export const intakeAdvice = [
  'Winter usually starts in September or October. Early May to mid-July is a common application window.',
  'Summer usually starts in March or April. Early December to mid-January is a common application window.',
]
export const chaptersGuide = [
  {
    id: 'bachelor',
    heading: 'I’m in my first semester',
    kicker: 'Bachelor’s route',
    intro:
      'You study in Bangladesh and want a first degree in Germany. First establish how you can enter your chosen subject.',
    blocks: [
      [
        'What can I do now?',
        'Keep your SSC and HSC certificates, marks, enrolment evidence and course outlines. In the DAAD admission database select Bangladesh, your exact certificate, marks and completed study. Save the result. If your first year is still in progress, ask admissions how to report it.',
      ],
      [
        'Example A · No completed university year',
        'For a Bangladesh science HSC with at least 50% of the maximum points and no prior study, DAAD shows a preparatory route for specified fields, including technical and natural sciences. A Studienkolleg prepares you for the Feststellungsprüfung, the qualifying exam. Check German level, entry test, subject track and deadline. Even an English degree may need German for this step.',
      ],
      [
        'Example B · One successful year',
        'For the qualifying HSC route above, at least one successful full-time academic year in a scientific subject at a recognised Bangladeshi institution can open direct entry in that field or a related one. Obtain official results. If you have a different certificate, stream or grading scale, run your own check. Let the university assess it.',
      ],
      [
        'Will I start in semester three?',
        'Admission and credit recognition are separate decisions. Ask the programme about higher-semester entry and the examination office about recognising individual modules. Keep studying while you verify your options.',
      ],
    ],
    task: 'Ask admissions “I am studying CSE in Bangladesh. With my HSC and current transcript, which entry route applies for your B.Sc., and what proof would you require after one year?”',
    sources: ['elig', 'hsc', 'year', 'prep', 'bd'],
  },
  {
    id: 'master',
    heading: 'When can I apply?',
    kicker: 'Master’s route',
    intro:
      'Start with the exact master’s programme. Each department decides which degrees, subject credits, grades and tests it accepts.',
    blocks: [
      [
        'If you are in your final year',
        'Check whether the programme accepts preliminary records from a Bangladeshi university. Some restrict this option to certain countries. Ask what proof of expected completion is needed and when the final certificate must arrive. If the documents will be late, compare the next intake before paying.',
      ],
      [
        'If you have graduated',
        'Collect your degree certificate, full transcript and the official grading scale. For uni-assist, the scale must show the minimum cumulative grade point average (CGPA) for the degree. If you only see a course pass mark, ask the registrar for an official statement.',
      ],
      [
        'Worked example · Paderborn M.Sc. Computer Science',
        'The department specifies at least 20 credits each in software engineering and theoretical CS, plus 15 each in computer engineering and CS mathematics. Check the current English certificate, GRE or dMAT Computer Science rules and exceptions. These thresholds apply to this programme.',
      ],
      [
        'How do I show the match?',
        'Make a row for each requirement. For theory, list modules such as Automata, their transcript codes, local credits and syllabus pages. Ask how local units convert. Keep uncertain matches open until confirmed. A similar course title alone may be insufficient.',
      ],
    ],
    task: 'Ask “Do you accept my current transcript from Bangladesh for the winter intake? When is the final degree due, and how should I document my module credits?”',
    sources: ['rules', 'bd', 'cs', 'apply'],
  },
  {
    id: 'searching',
    heading: 'Which programmes fit?',
    kicker: 'Shortlist and deadlines',
    intro:
      'Start with three programmes. Keep a course only when you can point to its current university page and explain why it fits.',
    blocks: [
      [
        '1   Search widely, then open the department page',
        'On DAAD or Hochschulkompass, filter by degree, subject, teaching language, location and intake. Compare tuition, semester contribution and admission restrictions. If a directory is down or asks for verification, use DAAD or the department website. Use the university’s own page to confirm the rules for international applicants with foreign qualifications.',
      ],
      [
        '2   Try a real example',
        'Saarland University’s English Computer Science B.Sc. has limited places and starts in winter. Its page lists 15 July as the regular deadline and links to the SIC portal. Read the selection tracks and any earlier deadlines. Check whether you qualify for the subject before booking a test. For a master’s, use the Paderborn example in the master’s section.',
      ],
      [
        '3   Work backwards from the deadline',
        intakeAdvice.join(' ') +
          ' Some courses open once a year or close much earlier. Record the year, time zone and separate dates for applications, missing documents and enrolment.',
      ],
      [
        '4   Check the language rule twice',
        'Record the accepted tests, minimum scores and validity for this course. Do not assume that a letter about English instruction qualifies. Check the Dhaka visa instructions separately. Allow time for test dates, results, translation and a retake.',
      ],
    ],
    task: 'For each course, mark it “keep”, “ask” or “drop”. Give one reason. If you are missing a required module or certificate, write down who can clarify it.',
    sources: ['daad', 'compass', 'mygu', 'bsc', 'cs', 'season'],
  },
  {
    id: 'apply',
    heading: 'Who submits the application?',
    kicker: 'Documents and decisions',
    intro:
      'Find the route named by your programme. uni-assist evaluates applications for participating universities. The university makes the admission decision.',
    blocks: [
      [
        'Direct · You submit to the university',
        'Use its own portal. Check the correct degree, semester and applicant category. Complete every submission step and save the receipt.',
      ],
      [
        'Standard · uni-assist forwards eligible files',
        'Apply in My assist, upload the required records, pay any handling fee and submit. Watch your status and messages. Follow any additional university registration steps.',
      ],
      [
        'VPD · You submit twice',
        'Request the preliminary review document (VPD) from uni-assist. Download it and submit it with your university application by the stated deadline. The VPD alone does not apply for a place. uni-assist recommends starting at least eight weeks early.',
      ],
      [
        'Before you submit',
        'Compare names, dates, school results, transcript, degree grading scale, language proof, test scores and course descriptions. Check translation, certification and file rules. Add your CV, motivation letter and references where required. Save the exact files and payment confirmation.',
      ],
      [
        'Offer, conditions or refusal?',
        'Check the portal and email. Record dates for accepting the place, meeting conditions, paying and enrolling. If refused, read the reason, compare the submitted files and follow the stated review procedure and deadline. Ask about deferral if timing is tight.',
      ],
    ],
    task: 'Write down which organisation needs your last submission. For a VPD application, make two calendar reminders.',
    sources: ['standard', 'vpd', 'bd', 'admit', 'ua'],
  },
  {
    id: 'finance',
    heading: 'What will it cost?',
    kicker: 'Money and funding',
    intro:
      'Keep three amounts separate. What do you pay to apply, what will you spend while studying, and what funding must you prove?',
    blocks: [
      [
        'Applying · a three-course example',
        'uni-assist lists €75 for the first course and €30 per additional course in the same semester. Three fee-paying courses cost €135. Check whether your university covers the fee. Budget separately for tests, translation and certified documents.',
      ],
      [
        'Tuition and semester contribution',
        'Many public programmes charge no tuition, but exceptions include some states, institutions and degree types. Check the exact programme for non-EU fees. DAAD gives a separate semester contribution range of roughly €70 to €430. Check what it includes.',
      ],
      [
        'Living costs and funding',
        'DAAD estimates €900 to €1,200 per month depending on location. Check local rent, food, health insurance, travel and study materials. Allow for a housing deposit and travel to Germany. Search scholarships early and verify eligibility and closing dates. Plan without assuming a job or scholarship.',
      ],
      [
        'Proof of funds for Dhaka',
        'The embassy lists scholarship or stipend evidence, a qualifying formal sponsorship declaration from Germany, or a blocked account. Its checklist currently shows €11,904 with €992 available per month for 12 months. A blocked account releases your living money in instalments. Do not count the same funds twice. Check the current amount and provider fees before transferring money.',
      ],
    ],
    task: 'On each programme page find the tuition and semester contribution. Check a real room listing in that city. If a number is unknown, mark it for follow-up.',
    sources: ['fees', 'costs', 'funding', 'housing', 'visa'],
  },
  {
    id: 'visa',
    heading: 'From admission to VFS',
    kicker: 'German student visa · Dhaka',
    intro:
      'Use the German Embassy Dhaka checklist for your own case. A university offer and a visa decision are separate steps.',
    blocks: [
      [
        '1   Start with valid admission',
        'The old waiting list is closed. Use the Consular Services Portal (CSP) with a valid admission letter. Answer its questions accurately, upload the required documents and submit. Monitor requests for corrections. A previous applicant’s waiting time cannot predict yours.',
      ],
      [
        '2   Check the file before uploading',
        'Check your passport, blank pages, data-page copy, biometric photo, forms, admission, school and higher education records, language proof, motivation, CV, funds, insurance and fees against the current list. Provide English or German translations for Bangla documents. Take required originals to the appointment.',
      ],
      [
        '3   Recheck test and insurance dates',
        'For English programmes the checklist names IELTS or TOEFL, with specific exemptions. For German programmes check German proof. Read the FAQ on test format, age and enrolment. The checklist requires travel health insurance from arrival to enrolment for at least three months. Check student health cover separately.',
      ],
      [
        '4   Book when invited',
        'After successful preliminary review, follow instructions to book with VFS, the collection service. Bring the required documents and give biometrics. VFS forwards the file. The embassy decides and may request evidence or an interview. Stay reachable for passport return.',
      ],
    ],
    task: 'Save the embassy checklist and check it again before your appointment. Never post passports, financial records or application IDs in a public Q&A.',
    sources: ['visa', 'faq', 'portal'],
  },
  {
    id: 'arrivalGuide',
    heading: 'What happens after a decision?',
    kicker: 'Enrolment and arrival',
    intro:
      'Use your university’s international office for campus-specific steps. Follow the embassy decision and local authority instructions for your case.',
    blocks: [
      [
        'If your visa is delayed or refused',
        'Ask admissions in writing about the last arrival date, late enrolment or a later intake. Do not assume your place will carry over. If refused, follow the instructions and deadlines in your notice. Get qualified advice about any formal remedy.',
      ],
      [
        'If your visa is issued',
        'Check the spelling of your name, passport number, validity dates and conditions before travelling. Keep admission, proof of funding, insurance, accommodation details and the university contact accessible. Avoid non-refundable commitments while waiting for a decision.',
      ],
      [
        'Find a room and enrol',
        'Check student residences and shared flats early. Confirm the landlord, contract, location and deposit terms before paying. Ask about temporary accommodation if needed. Follow the enrolment deadline, arrange accepted health insurance, pay required fees and activate your university account.',
      ],
      [
        'After moving in',
        'Ask the housing provider for the confirmation needed for address registration. Check the city’s process promptly. DAAD describes a two-week registration period after moving in. Contact the local immigration authority early about a study residence permit and apply before your visa expires.',
      ],
      [
        'Before classes start',
        'Find orientation, module registration, transport arrangements and academic advising. Keep a folder of confirmations and calendar reminders for renewals.',
      ],
    ],
    task: 'Save your university’s international office and city registration pages. Write down who you will contact if your travel date changes.',
    sources: ['housing', 'settle', 'costs', 'visa', 'faq'],
  },
]
export const glossary = {
  id: 'terms',
  heading: 'What do these words mean?',
  kicker: 'German university terms',
  intro: 'Use this page when a programme page, letter or application portal switches to German.',
  blocks: terms,
  task: 'When you see NC-free, still check your academic eligibility and required language proof.',
  sources: ['guide', 'elig'],
}
export const chaptersAll = [...chaptersGuide, glossary]
export const refList = (keys) =>
  keys
    .map((k) => `<a href="${links[k][1]}" target="_blank" rel="noopener noreferrer">${links[k][0]}</a>`)
    .join(' · ')
export const readChapter = (c) =>
  `<p>${c.intro}</p><dl>${c.blocks.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl><p class="try">${c.task}</p><div class="sources">${refList(c.sources)}</div>`

export const fields = [
  ['programme', 'University and programme', 'e.g. Saarland University, Computer Science B.Sc.'],
  ['url', 'Official programme page', 'https://…'],
  ['deadline', 'Deadline and intake', 'Year, date and time zone or “check with admissions”'],
  ['route', 'Where to submit', 'Direct, standard uni-assist or VPD'],
  ['gap', 'What do I still need?', 'Language, credits, costs or a missing document'],
]
export const recordValue = (get, i, key) => get('course.' + i + '.' + key, '')
const printHeader = (tag, n) =>
  `<header><span>LU Alumni Series &nbsp; / &nbsp; Study in Germany</span><span>${tag} &nbsp; · &nbsp; ${pad(n)}</span></header>`
const printBottom = `<footer><a href="${new URL("./", location.href)}">Open the study guide</a><span>Checked ${reviewed}</span></footer>`
const printSheet = (title, tag, n, body, cl = '') =>
  `<article class="sheet ${cl}" id="sheet-${n}">${printHeader(tag, n)}<h1>${title}</h1>${body}${printBottom}</article>`
const dayPlan = [
  ['Today', 'Pick a route, find one programme and save its official page.'],
  ['Within three days', 'Check the intake and deadline. Name one missing document.'],
  ['This week', 'Compare three programmes. Ask one precise question and set a follow-up date.'],
]
export function handbook() {
  const intro = printSheet(
    'From Bangladesh<br><em>to Germany</em>',
    'Student guide',
    1,
    `
 <p class="lead">A practical guide to choosing a degree, applying and preparing for a student visa.</p>
 <p>${name} · Paderborn University<br>IEEE Computer Society · Leading University</p>
 <h2>How to apply in six steps</h2>
 <ol class="pdfSteps">${applicationSteps.map(([step], i) => `<li><a href="#sheet-${[4, 4, 5, 5, 5, 7][i]}"><b>${pad(i + 1)}</b> ${step}</a></li>`).join('')}</ol>
 <h2>What changes for your degree?</h2>
 <div class="readmap"><a href="#sheet-2"><b>01 &nbsp; I just started university</b>Check bachelor’s entry and previous study <span>p. 2</span></a>
 <a href="#sheet-3"><b>02 &nbsp; I’m finishing my degree</b>Check whether you can apply before graduation <span>p. 3</span></a>
 <a href="#sheet-3"><b>03 &nbsp; I already graduated</b>Match your degree to a master’s programme <span>p. 3</span></a></div>
 <h2>Your next seven days</h2><dl>${dayPlan.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
 <p class="try">Check costs on p. 6 and visa and arrival steps on pp. 7–8. Use the glossary on p. 9 and fill in the shortlist on p. 10.</p>
 <p>Verify requirements with the university and embassy before paying or applying.</p>`,
    'cover',
  )
  const work = printSheet(
    'My programme shortlist',
    'Worksheet',
    10,
    `
 <p>Complete this page on paper or <a href="${new URL("./", location.href)}">fill in My guide online</a> and save your own plan as a PDF. Keep private records off shared devices.</p>
 <div class="writing">My subject, degree and target intake</div>
 ${[1, 2, 3].map((i) => `<h2>${pad(i)} &nbsp; Programme and university</h2><div class="writing">Official page and contact</div><div class="writing">Application route, deadline and year</div><div class="writing">Required proof, estimated cost and missing items</div>`).join('')}
 <h2>What will I do next?</h2><div class="writing">One question to ask and who can answer it</div><div class="writing">My next action and follow-up date</div>
 <p><a href="${new URL("../", location.href)}">Open the webinar replay</a> &nbsp; · &nbsp; <a href="${new URL("./", location.href)}">Open the interactive guide</a></p>`,
    'worksheet',
  )
  return (
    intro +
    chaptersAll.map((c, i) => printSheet(c.heading, c.kicker, i + 2, readChapter(c), c.id)).join('') +
    work
  )
}
// Render text from local storage as text only. Never fetch a student's typed URLs.
export function planHTML(get, bookmarks) {
  const track = studyPaths[get('track', 3)] || studyPaths[3]
  const intake = get('intake') === 'Summer'
  const ticked = get('checks', [])
  return `<article class="sheet personal">
 ${printHeader('Personal plan', 1)}<h1>My next seven days</h1>
 <h2>${track[0]} · ${intake ? 'Summer' : 'Winter'}</h2><p>${track[1]} ${track[2]}</p>
 <p>${intakeAdvice[+intake]} Check the exact international deadline for each course.</p>
 <p class="try">Today, save a programme. By day three, verify the deadline. By day seven, compare three courses and send one question.</p>
 <h2>My shortlist</h2>${[0, 1, 2]
   .map((i) => {
     const values = fields.map(([k, label]) => [label, recordValue(get, i, k)]).filter(([, v]) => v)
     return values.length
       ? `<section class="choice"><h3>Programme ${i + 1}</h3>${values.map(([k, v]) => `<div><b>${k}</b> &nbsp; ${esc(v)}</div>`).join('')}</section>`
       : ''
   })
   .join('')}
 <h2>Notes and follow-up</h2><p class="mytext" dir="auto">${esc(get('goal', '')) || 'Who will I ask? What do I need to check, and by when?'}</p>
 <section class="checkprint"><h2>Document review</h2>${docs.map((d, i) => `<div>${ticked.includes(i) ? '[x]' : '[  ]'} &nbsp; ${d}</div>`).join('')}<p>Verify which items apply to you. Only your university can confirm eligibility.</p></section>
 ${bookmarks.length ? '<h2>Saved slides</h2>' + bookmarks.map((s) => `<a href="${new URL("../", location.href)}#${s.id}">${esc(s.title)}</a>`).join(' · ') : ''}
 <p><a href="${new URL("../", location.href)}${handbookFile}">Full student handbook</a> · ${refList([track[3], 'bd', 'visa'])}</p>${printBottom}</article>`
}
