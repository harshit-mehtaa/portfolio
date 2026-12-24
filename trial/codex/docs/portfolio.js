// The gallery uses real product captures, with synthetic figures throughout.
const screens = [
  ['overview', 'Dashboard', 'See the household’s finances in one place',
    'The dashboard combines bank balances, deposits and investments. In this sample household, the family has ₹26,600 left in its monthly budget.'],
  ['import', 'Import', 'Bring in a bank statement',
    'The import screen accepts statements from five Indian banks. Family members can review transactions and check for duplicates before saving.'],
  ['transactions', 'Transactions', 'Separate spending from money moved',
    'Here, ₹15,000 went to transfers and investments. Keeping that separate leaves ₹52,900 in spending. The daily chart helps the family find the transactions behind a spike.'],
  ['budgets', 'Budgets', 'Check the month-end forecast',
    'At the current pace, the family is projected to spend ₹78,090 of its ₹79,500 budget. That leaves a buffer of ₹1,410.'],
  ['mobile', 'Mobile', 'Check balances on a phone',
    'The same family overview rearranges into a single column, with a bottom navigation bar for recording purchases on the go.']
]

const byId = id => document.getElementById(id)
const theme = byId('theme')
function setTheme(preference) {
  const root = document.documentElement
  if (preference === 'light' || preference === 'dark') root.dataset.theme = preference
  else delete root.dataset.theme
  theme.value = root.dataset.theme || 'system'
  theme.parentElement.title = 'Theme: ' + theme.selectedOptions[0].text
}
setTheme(document.documentElement.dataset.theme)
theme.parentElement.hidden = false
theme.addEventListener('change', () => {
  setTheme(theme.value)
  try {
    if (theme.value === 'system') localStorage.removeItem('portfolio.theme')
    else localStorage.setItem('portfolio.theme', theme.value)
  } catch { /* The selection still works for this page. */ }
})
window.addEventListener('storage', event => {
  if (event.key === 'portfolio.theme' || event.key === null) setTheme(event.newValue)
})

const tour = byId('tour')
const screenButtons = screens.map(([, label], index) => {
  const tab = document.createElement('button')
  tab.textContent = label
  tab.onclick = () => showScreen(index)
  tour.querySelector('.slides').append(tab)
  return tab
})
let current = 0
function showScreen(index) {
  current = (index + screens.length) % screens.length
  const [file, label, title, caption] = screens[current]
  screenButtons.forEach((tab, i) => tab.setAttribute('aria-pressed', i === current))
  const src = 'screens/' + file + '.png'
  byId('screen').src = src
  byId('screen').alt = label + ' screenshot with sample data. Open full size in a new tab.'
  byId('screen').classList.toggle('portrait', file === 'mobile')
  byId('full').href = src
  tour.querySelector('.enlarge').href = src
  byId('count').textContent = (current + 1) + ' / ' + screens.length
  byId('step').textContent = title
  byId('caption').textContent = caption
}
byId('prev').onclick = () => showScreen(current - 1)
byId('next').onclick = () => showScreen(current + 1)
tour.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault()
    showScreen(current + (event.key === 'ArrowRight' ? 1 : -1))
    if (screenButtons.includes(document.activeElement)) screenButtons[current].focus()
  }
})

for (const trigger of document.querySelectorAll('[data-dialog]')) {
  const dialog = byId(trigger.dataset.dialog)
  if (!dialog.showModal) continue
  trigger.setAttribute('aria-haspopup', 'dialog')
  trigger.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    if (dialog === tour) showScreen(0)
    dialog.showModal()
    dialog.scrollTop = 0
  }
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
    }
  }
}

// Prepare a draft locally. No submission service or client data storage.
const form = byId('brief')
const service = byId('service')
const goal = byId('goal')
const timeline = byId('timeline')
const feedback = byId('status')
const fallback = byId('fallback')
const defaultMessage = feedback.textContent
const examples = {
  'AI tool or automation': 'We want to route requests to the right team based on the message.',
  'Interactive 3D walkthrough': 'We have floor plans and need a walkthrough for a client review.',
  '4K architectural film': 'We need a short film showing the lighting and finishes in a new apartment.',
  'Walkthrough and film': 'We’d like to show our clients a renovation in 3D before construction starts.'
}
function updateExample() {
  goal.placeholder = examples[service.value] || 'We need a dashboard to track orders across three stores.'
}
function resetFeedback() {
  feedback.textContent = defaultMessage
  fallback.hidden = true
  goal.setCustomValidity('')
}
function usePlannerBrief(type, text) {
  if (goal.value.trim() && goal.value !== text &&
      !window.confirm('Replace the existing project description in your inquiry with this brief?')) return
  byId('planner').close()
  service.value = type
  goal.value = text
  goal.rows = 9
  updateExample()
  resetFeedback()
  window.location.hash = 'contact'
  byId('contact').scrollIntoView()
  goal.focus({preventScroll:true})
  goal.setSelectionRange(0, 0)
}
service.onchange = updateExample
for (const link of document.querySelectorAll('[data-service]')) {
  link.onclick = () => {
    link.closest('dialog')?.close()
    service.value = link.dataset.service
    updateExample()
    resetFeedback()
  }
}
function compose() {
  const body = ['Hi Harshit,', '', 'I’d like to discuss a project.', 'Project type: ' + service.value,
    '', goal.value.trim()]
  if (timeline.value.trim()) body.push('', 'Target date: ' + timeline.value.trim())
  body.push('', 'Could we discuss scope, timing and a quote?')
  return body.join('\n')
}
form.oninput = resetFeedback
function validate() {
  goal.setCustomValidity(goal.value.trim() ? '' : 'Add a short project description.')
  return form.reportValidity()
}
form.onsubmit = event => {
  event.preventDefault()
  if (!validate()) return
  const subject = service.selectedIndex ? 'Project inquiry — ' + service.value : 'Project inquiry'
  feedback.textContent = 'If your email app didn’t open, copy the brief and email it to ' + byId('email').textContent + '.'
  window.location.href = byId('email').href + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(compose())
}
byId('copy').onclick = async () => {
  if (!validate()) return
  const brief = compose()
  try {
    await navigator.clipboard.writeText(brief)
    feedback.textContent = 'Brief copied. Paste it into an email or LinkedIn message.'
  } catch {
    fallback.hidden = false
    fallback.value = brief
    fallback.select()
    feedback.textContent = 'Copy the selected text below into an email or LinkedIn message.'
  }
}
form.hidden = false
