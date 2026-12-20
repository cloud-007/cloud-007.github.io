export const links = {
  research: [
    'Find a PhD',
    'https://www.research-in-germany.org/en/your-goal/phd/find-your-phd-position.html',
  ],
  hsc: [
    'DAAD · HSC example',
    'https://www.daad.de/en/studying-in-germany/requirements/admission-database/?ad-layer=6&ad-layerId=6021',
  ],
  year: [
    'DAAD · one year',
    'https://www.daad.de/en/studying-in-germany/requirements/admission-database/?ad-layer=5&ad-layerId=5060',
  ],
  bsc: ['Saarland B.Sc.', 'https://www.uni-saarland.de/en/study/programmes/bachelor/computer-science.html'],
  fees: ['uni-assist fees', 'https://www.uni-assist.de/en/how-to-apply/apply-online/pay-submit/'],
  reachout: ['Reachout project', 'https://github.com/cloud-007/hackathon-cse-carnival-2'],
  win: [
    'Champion certificate',
    'https://github.com/cloud-007/My-Certificates/blob/main/Hackathon_Champion.pdf',
  ],
  prep: [
    'Studienkolleg',
    'https://www.uni-assist.de/en/how-to-apply/get-information/studienkolleg-preparatory-course/',
  ],
  costs: ['DAAD costs', 'https://www.daad.de/en/studying-in-germany/living-in-germany/finances/'],
  funding: ['Scholarships', 'https://www.daad.de/en/studying-in-germany/scholarships/'],
  housing: ['Finding a room', 'https://www.daad.de/en/studying-in-germany/living-in-germany/renting/'],
  settle: [
    'Registration and residence',
    'https://www.daad.de/en/studying-in-germany/living-in-germany/registering/',
  ],
  myguide: ['Open My guide', new URL('./guide/', import.meta.url).href],

  portfolio: ['My portfolio', 'https://cloud-007.github.io/'],
  linkedin: ['LinkedIn', 'https://linkedin.com/in/-mazharulislam-/'],
  github: ['GitHub', 'https://github.com/cloud-007'],
  cf: ['Codeforces', 'https://codeforces.com/profile/cloud_007'],
  daad: [
    'DAAD programme finder',
    'https://www.daad.de/en/studying-in-germany/universities/all-degree-programmes/',
  ],
  compass: ['Hochschulkompass', 'https://www.hochschulkompass.de/en/'],
  elig: [
    'DAAD admission database',
    'https://www.daad.de/en/studying-in-germany/requirements/admission-database/',
  ],
  cs: [
    'Paderborn CS requirements',
    'https://cs.uni-paderborn.de/en/studies/getting-started/information-for-international-students/',
  ],
  bd: [
    'Bangladesh documents',
    'https://www.uni-assist.de/en/tools/info-country-by-country/details-country/country/bd/',
  ],
  ua: ['uni-assist', 'https://www.uni-assist.de/en/'],
  vpd: ['VPD procedure', 'https://www.uni-assist.de/en/how-to-apply/plan-your-application/vpd/'],
  standard: [
    'Standard procedure',
    'https://www.uni-assist.de/en/how-to-apply/plan-your-application/standard-procedure/',
  ],
  visa: ['Dhaka study visa checklist', 'https://dhaka.diplo.de/bd-en/service/2685884-2685884'],
  faq: ['Embassy FAQ', 'https://dhaka.diplo.de/bd-en/service/2689586-2689586'],
  portal: ['Consular Services Portal', 'https://digital.diplo.de/studium/'],
  campus: ['Paderborn University', 'https://www.uni-paderborn.de/en/university'],
  lu: ['Leading University', 'https://lus.ac.bd/'],
  mygu: ['MyGermanUniversity', 'https://www.mygermanuniversity.com/'],
  season: [
    'DAAD application periods',
    'https://www.daad.de/en/studying-in-germany/requirements/application-process/',
  ],
  rules: ['Master’s requirements', 'https://www.uni-assist.de/en/how-to-apply/get-information/master/'],
  admit: [
    'Evaluation results',
    'https://www.uni-assist.de/en/how-to-apply/apply-online/status-evaluation-result/',
  ],
  guide: ['German study glossary', 'https://www.uni-assist.de/en/tools/glossary-of-terms/'],
  apply: [
    'University admissions',
    'https://www.uni-paderborn.de/en/studies/international-office/degree-students/application-for-admission-terms/application-for-admission-procedure-and-documents',
  ],
}
export const origin = 'https://mazhar-talks.vercel.app'
export const title = 'Choices, Challenges & Opportunities'
export const name = 'Md Mazharul Islam Emon'
export const subtitle = 'From software engineering to higher education in Germany'
export const chapters = [
  'At Leading University',
  'From industry to study',
  'My journey to Germany',
  'Applying from Bangladesh',
  'Visa and enrolment',
  'Bachelor’s and master’s',
  'Conversation',
]
// Each detail slide carries the same step number on the stage and in replay.
// The guide uses the same order and links to the relevant handbook section.
export const applicationSteps = [
  ['Find programmes', 'Choose a subject, degree and intake.', 'searching', ['search', 'words']],
  ['Check the fit', 'Compare entry rules, language and costs.', 'searching', ['match']],
  ['Prepare your file', 'List deadlines, tests and documents.', 'checklist', ['intakes', 'documents']],
  ['Submit the application', 'Use the right portal and save proof.', 'apply', ['routes', 'submit']],
  ['Read the decision', 'Check offer conditions and reply dates.', 'apply', ['decision']],
  [
    'Prepare for Germany',
    'Plan funding, visa, enrolment and travel.',
    'visa',
    ['dhaka', 'funds', 'online', 'vfs', 'enrol'],
  ],
]
const page = (id, chapter, title, links = [], extra = {}) => ({ id, chapter, title, links, ...extra })
const poll = (id, chapter, title, opts, context = '') => page(id, chapter, title, [], { opts, context })
export const slides = [
  page('welcome', 0, title),
  page('outcome', 0, 'Today’s agenda', ['myguide']),
  poll('semester', 0, 'Where are you in your studies?', [
    'Semester 1–2',
    'Semester 3–4',
    'Semester 5–6',
    'Semester 7–8',
    'Already graduated',
  ]),
  poll('plans', 0, 'What would you like to do after graduation?', [
    'Work in Bangladesh',
    'Work remotely for a global team',
    'Study abroad',
    'Start a business',
    'Join the civil service',
    'Still figuring it out',
  ]),
  page('first-contest', 0, 'From my first contest to Codeforces Expert', ['lu']),
  page('contests', 0, 'Three years of IEEEXtreme', ['cf', 'portfolio']),
  page('hackathon', 0, 'National Hackathon champion', ['reachout', 'win']),
  poll('practice', 0, 'Does every software engineer need competitive programming?', [
    'Yes, it’s essential',
    'Useful, but optional',
    'I’d prioritise building products',
    'It depends on the role',
  ]),
  page('clubs', 0, 'Three clubs, three roles'),
  page('career', 1, '1,276 days at LII Lab', ['portfolio']),
  poll('return', 1, 'Would you leave a senior software engineering role to become a student again?', [
    'Stay in the job',
    'Leave for a master’s',
    'Study alongside work',
    'I’m unsure',
  ]),
  page('germany', 1, 'Why I chose Germany', ['campus', 'costs']),
  page('days', 2, 'How many days did it take?', [], { guess: 879 }),
  poll(
    'rejected',
    2,
    'Paderborn rejected me. What would you do?',
    [
      'Check the submitted file',
      'Appeal immediately',
      'Apply elsewhere',
      'Try next semester',
      'Keep working',
    ],
    '15 June 2026',
  ),
  page('correction', 2, 'I sent the wrong grading sheet.'),
  page('arrival', 2, 'Five days after admission'),
  page('duration', 2, 'Where did the 879 days go?'),
  page('roadmap', 3, 'Applying to university in Germany', ['myguide', 'season']),
  page('search', 3, 'Find three programmes to compare', ['daad', 'compass', 'mygu', 'cs', 'ua']),
  page('words', 3, 'Reading a German programme page', ['guide']),
  page('match', 3, 'Do I meet the requirements?', ['elig', 'bsc', 'cs', 'costs']),
  page('intakes', 3, 'Which intake works for you?', ['season']),
  page('documents', 3, 'Build your document checklist', ['bd', 'cs']),
  page('routes', 3, 'Where do I apply?', ['standard', 'vpd', 'season']),
  page('submit', 3, 'How do I know I’ve applied?', ['fees', 'admit']),
  page('decision', 3, 'What does the decision letter say?', ['admit', 'apply']),
  page('dhaka', 4, 'Starting a student visa application', ['faq', 'visa']),
  page('funds', 4, 'How can I prove my funding?', ['visa', 'costs', 'funding']),
  page('online', 4, 'The online visa application', ['portal', 'visa']),
  page('vfs', 4, 'At VFS and after', ['visa', 'faq']),
  page('enrol', 4, 'From an offer to enrolment', ['housing', 'settle', 'apply']),
  page('eligibility', 5, 'Bachelor’s entry after starting at LU', ['elig', 'hsc', 'year', 'prep', 'bd']),
  page('masters', 5, 'What changes for a master’s?', ['rules', 'cs', 'bd']),
  page('action', 6, 'Your next seven days'),
  page('questions', 6, 'Q&A'),
  page('thanks', 6, 'Thank you', ['portfolio', 'linkedin', 'github']),
]
export const isPoll = (s) => !!(s?.opts || s?.guess)
export const byId = (id) => slides.find((s) => s.id === id)
export const number = (id) => slides.findIndex((s) => s.id === id) + 1
// Numeric anchors and local saves belong to the original published deck.
const legacy =
  'welcome welcome plans first-contest contests practice clubs career career career return germany germany days days rejected correction arrival arrival duration arrival eligibility eligibility words intakes search routes eligibility documents documents dhaka online vfs search germany first-contest questions thanks'.split(
    ' ',
  )
export const resolveSlide = (key) => byId(/^\d+$/.test(key) ? legacy[+key - 1] : key)
export const terms = [
  ['Universität', 'A university with a research focus. Look for its research groups and thesis topics.'],
  ['Hochschule', 'A general term for a higher education institution. Check which type it is.'],
  ['Fachhochschule', 'A university of applied sciences. Look for project work or an industry semester.'],
  ['NC', 'Numerus clausus. Places are limited, so eligible applicants may compete for a seat.'],
  ['NC-free', 'No numerical cap. You still need the required qualifications and language proof.'],
  ['ECTS', 'Credits measuring workload. A full-time semester typically carries 30 ECTS.'],
  ['VPD', 'A preliminary evaluation from uni-assist. You send it to the university with your application.'],
  ['HZB', 'Your higher education entrance qualification. Check how your school and study records count.'],
  ['Studienkolleg', 'A preparatory course that can lead to an assessment exam before degree study.'],
  ['Semesterbeitrag', 'A contribution paid each semester for student services. Check tuition separately.'],
  ['Zulassung', 'Admission. Read the offer for conditions and the date to accept.'],
  ['Immatrikulation', 'Enrolment. Complete the university’s steps to become a registered student.'],
]
export const docs = [
  'Passport',
  'School marks and certificates',
  'Transcripts and grading rules',
  'Official course descriptions',
  'Language certificate',
  'CV',
  'Motivation letter, if required',
  'References, if required',
  'GRE or dMAT, if required',
  'Degree certificate, if applicable',
]
// Preserve existing browser choices 0–3. Graduate is a new, distinct path.
export const tracks = ['Bachelor’s', 'Master’s · final year', 'PhD', 'Still exploring', 'Master’s · graduate']
export const xtreme = [
  ['2020', '14.0', 'LURisingStar', '9th', '465th'],
  ['2021', '15.0', 'SchrodenBug', '6th', '164th'],
  ['2022', '16.0', 'LazySquad', '2nd', '149th'],
]
export const routes = [
  ['Direct', 'You apply in the university portal.', 'University reviews'],
  ['Standard', 'uni-assist checks your file.', 'It forwards eligible files'],
  ['VPD', 'uni-assist issues a VPD.', 'You apply with it'],
]
export const dates = [
  ['2 May 2024', 'I joined the old visa waiting list.'],
  ['Aug 2025', 'I scored 6.5 overall in IELTS.'],
  [
    '15 Jun 2026',
    'Paderborn rejected my application. I discovered the wrong grading sheet and sent the correct one with my appeal.',
  ],
  ['2 Jul 2026', 'I received admission to M.Sc. Computer Science.'],
  ['7 Jul', 'Embassy document email'],
  ['8 Jul', 'VFS appointment booked'],
  ['20 Jul', 'Blocked account funding confirmed'],
  ['11 Aug', 'Application submitted at VFS Dhaka'],
  ['12 Aug', 'Embassy processing began'],
  ['31 Aug', 'Passport returned with visa'],
  ['4 Sep', 'University enrolment'],
  ['17 Sep', 'Visa validity began'],
  ['28 Sep', 'Arrival in Frankfurt'],
  ['1 Oct', 'Move to Paderborn'],
]
export const milestones = [
  ['Sep 2018', 'I started CSE at Leading University.'],
  [
    '2019',
    'My first inter-university contest at LICT SUST TechFest in April and LU CSE Carnival in November.',
  ],
  [
    '2020',
    'Computenigma at BAIUST, fifth in LU’s intra-university contest, Google Code Jam qualification in April and ninth nationally at IEEEXtreme 14.0 in October.',
  ],
  [
    '2021',
    'Codeforces Expert in April, LU Research Bootcamp organiser in September, sixth nationally at IEEEXtreme 15.0 in October and LU TechStorm 4 champion in November.',
  ],
  [
    '2022',
    'I mentored juniors, qualified for Code Jam again in April. I set my first problems that month, placed second nationally at IEEEXtreme 16.0 in October and completed my B.Sc. in December.',
  ],
  [
    '2023',
    'Chapter handover and election in May, IEEE Outstanding Leadership Volunteer Award in August and National Hackathon champion at LU CSE Carnival Chapter 2 in October. Our two-person LU OVREAM team built Reachout in 24 hours.',
  ],
  [
    '2024',
    'I set two IEEE CS contests in May and judged and set problems for the Intra IEEE Programming Contest in September.',
  ],
]
