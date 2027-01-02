// The gallery uses real product captures, with synthetic figures throughout.
const screens = [
  ["overview","Home","See the family’s net worth over time","The dashboard shows how net worth has changed since April. Compare property, bank deposits and investments alongside the monthly budget."],
  ["transactions","Spending","See where the money went","The sample family spent ₹82,608 in January. The tracker keeps ₹61,389 in transfers and investments separate from spending."],
  ["budgets","Budgets","Check what’s left for the month","The household has used ₹63,818 of its ₹80,000 budget. The chart compares actual spending with an even pace through January."],
  ["rate","Loans","What if the home loan rate rises?","At 9% instead of 8.5%, this family could keep the same EMI and pay for five more months, or pay ₹1,229 more each month and keep the original end date."],
  ["tax","Tax Centre","Compare tax regimes by family member","The Tax Centre compares estimated tax under the old and new regimes for each earner, then adds up the difference for the household."],
  ["import","Import","Bring in a bank statement","The import screen shows the three steps for adding a CSV or digital PDF statement from HDFC, SBI, ICICI, Axis or Kotak."],
  ["mobile","Mobile","Check the dashboard on a phone","Switch between the whole family and individual members. The bottom bar keeps transactions and accounts within reach."]
]

const byId = id => document.getElementById(id)
const menu = document.querySelector('.menu')
const navigation = byId('navigation')
menu.hidden = false
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.onclick = () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
}
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu()
})
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !navigation.contains(event.target)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})
matchMedia('(max-width: 760px)').addEventListener('change', closeMenu)

const theme = byId('theme')
const nextTheme = {system:'light', light:'dark', dark:'system'}
const themeNames = {system:'System', light:'Light', dark:'Dark'}
function setTheme(preference) {
  const root = document.documentElement
  if (preference === 'light' || preference === 'dark') root.dataset.theme = preference
  else delete root.dataset.theme
  theme.value = root.dataset.theme || 'system'
  theme.title = 'Theme: ' + themeNames[theme.value] + '. Switch to ' + themeNames[nextTheme[theme.value]]
  theme.setAttribute('aria-label', theme.title)
}
setTheme(document.documentElement.dataset.theme)
theme.hidden = false
theme.addEventListener('click', () => {
  setTheme(nextTheme[theme.value])
  try {
    if (theme.value === 'system') localStorage.removeItem('portfolio.theme')
    else localStorage.setItem('portfolio.theme', theme.value)
  } catch { /* The selection still works for this page. */ }
})
window.addEventListener('storage', event => {
  if (event.key === 'portfolio.theme' || event.key === null) setTheme(event.newValue)
})

const recipes = [
  ['cookbook', 'Browse', 'Find a breakfast recipe', 'Filter the collection by Breakfast to compare pancakes, overnight oats and more.'],
  ['cook-recipe', 'Recipe', 'Classic Pancakes for four', 'Check the timing before you start. These pancakes take 10 minutes to prepare and 15 minutes to cook.'],
  ['cook-scale', 'Servings', 'Double the batch', 'Choosing 2× changes four servings to eight. The ingredient list updates from one egg to two, and doubles the flour and milk.'],
  ['cook-units', 'Units', 'Switch to cups and spoons', 'With eight servings still selected, Imperial shows 3 cups of flour and 2½ cups of milk.'],
  ['cook-phone', 'Mobile', 'Take the recipe into the kitchen', 'On a phone, the serving controls and ingredient list stack vertically so you can check quantities as you cook.']
]

function setupTour(tour, screens, prefix, extension) {
  const part = id => byId(prefix + id)
  const screenButtons = screens.map(([, label], index) => {
    const tab = document.createElement('button')
    tab.type = 'button'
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
    const src = 'screens/' + file + extension
    part('screen').src = src
    part('screen').alt = title + '. Open full size in a new tab.'
    part('screen').classList.toggle('portrait', file === 'mobile' || file === 'cook-phone')
    part('full').href = src
    tour.querySelector('.enlarge').href = src
    part('count').textContent = (current + 1) + ' / ' + screens.length
    part('step').textContent = title
    part('caption').textContent = caption
  }
  part('prev').onclick = () => showScreen(current - 1)
  part('next').onclick = () => showScreen(current + 1)
  tour.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      showScreen(current + (event.key === 'ArrowRight' ? 1 : -1))
      if (screenButtons.includes(document.activeElement)) screenButtons[current].focus()
    }
  })
  return () => showScreen(0)
}
const tours = new Map([
  [byId('tour'), setupTour(byId('tour'), screens, '', '.png?v=ab51535')],
  [byId('cook-tour'), setupTour(byId('cook-tour'), recipes, 'cook-', '.jpg')]
])

// Dialog fragments are shareable and participate in Back/Forward navigation.
function ordinaryClick(event) {
  return !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0
}
const triggers = [...document.querySelectorAll('[data-dialog]')]
let returnTo
function syncDialog() {
  const target = byId(location.hash.slice(1))
  for (const dialog of document.querySelectorAll('dialog[open]')) {
    if (dialog !== target) dialog.close()
  }
  // Restoring a fragment can move focus to the previous section after close().
  // Return keyboard users to the exact link that launched the dialog.
  if (returnTo && !target?.matches('dialog')) {
    const {trigger, y} = returnTo
    returnTo = null
    window.scrollTo({top:y, behavior:'instant'})
    trigger.focus({preventScroll:true})
  }
  if (!target?.matches('dialog') || !target.showModal || target.open) return
  const trigger = triggers[history.state?.opener]
  if (trigger) returnTo = {trigger, y:window.scrollY}
  tours.get(target)?.()
  target.showModal()
  target.scrollTop = 0
}

function dismiss(dialog) {
  if (history.state?.portfolioDialog === dialog.id) {
    history.back()
    return
  }
  dialog.close()
  if (location.hash === '#' + dialog.id) {
    // A visitor arriving via a direct link has no previous site entry.
    history.replaceState(null, '', location.pathname + location.search)
    triggers.find(t => t.dataset.dialog === dialog.id)?.focus()
  }
}
for (const [opener, trigger] of triggers.entries()) {
  const dialog = byId(trigger.dataset.dialog)
  if (!dialog.showModal) continue
  trigger.setAttribute('aria-haspopup', 'dialog')
  trigger.setAttribute('aria-controls', dialog.id)
  trigger.href = '#' + dialog.id
  if (trigger.dataset.caption) trigger.querySelector('.caption').textContent = trigger.dataset.caption
  trigger.onclick = event => {
    if (!ordinaryClick(event)) return
    event.preventDefault()
    trigger.focus({preventScroll:true})
    history.pushState({portfolioDialog:dialog.id, opener}, '', trigger.hash)
    syncDialog()
  }
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dismiss(dialog)
  dialog.addEventListener('cancel', event => {
    event.preventDefault()
    dismiss(dialog)
  })
  dialog.onclick = event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dismiss(dialog)
  }
}
window.addEventListener('hashchange', syncDialog)
window.addEventListener('pageshow', syncDialog)
document.addEventListener('DOMContentLoaded', syncDialog)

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
let copyVersion = 0
function resetFeedback() {
  copyVersion++
  feedback.textContent = defaultMessage
  fallback.hidden = true
  fallback.value = ''
  goal.setCustomValidity('')
}
function startInquiry(type, text) {
  const activeDialog = document.querySelector('dialog[open]')
  returnTo = null
  activeDialog?.close()
  service.value = type
  if (text !== undefined) {
    goal.value = text
    goal.rows = 9
    goal.setSelectionRange(0, 0)
    goal.scrollTop = 0
  }
  updateExample()
  resetFeedback()
  if (location.hash !== '#contact') {
    if (activeDialog) history.replaceState(null, '', '#contact')
    else history.pushState(null, '', '#contact')
  }
  // Keep the actual fields in view on short screens, even with a long draft.
  const compact = matchMedia('(max-width: 760px), (max-height: 700px)').matches
  const target = compact ? form : byId('contact')
  target.scrollIntoView({block:'start', behavior:'instant'})
  if (text !== undefined) goal.focus({preventScroll:true})
  else service.focus({preventScroll:true})
}
function usePlannerBrief(type, text) {
  if (goal.value.trim() && goal.value !== text &&
      !window.confirm('Replace the existing project description in your inquiry with this brief?')) return
  startInquiry(type, text)
}
service.onchange = updateExample
for (const link of document.querySelectorAll('[data-service]')) {
  link.onclick = event => {
    if (!ordinaryClick(event)) return
    event.preventDefault()
    startInquiry(link.dataset.service)
  }
}
function compose() {
  const body = ['Hello Beyond the Build,', '']
  if (service.selectedIndex) body.push('Project type: ' + service.value, '')
  body.push(goal.value.trim())
  if (timeline.value.trim()) body.push('', 'Target date: ' + timeline.value.trim())
  body.push('', 'Could you let me know how you’d approach this and what it might cost?')
  return body.join('\n')
}
form.oninput = resetFeedback
function validate() {
  goal.setCustomValidity(goal.value.trim() ? '' : 'Add a short project description.')
  return form.reportValidity()
}
form.onsubmit = async event => {
  event.preventDefault()
  if (!validate()) return
  resetFeedback()
  const version = copyVersion
  const brief = compose()
  try {
    await navigator.clipboard.writeText(brief)
    if (version !== copyVersion) return
    feedback.textContent = 'Brief copied. Paste it into your message.'
  } catch {
    if (version !== copyVersion) return
    fallback.hidden = false
    fallback.value = brief
    fallback.focus()
    fallback.select()
    feedback.textContent = 'Copy the selected text below into your message.'
  }
}
updateExample()
form.hidden = false

const houseDialog = document.getElementById('house')
houseDialog.addEventListener('close', () => houseDialog.querySelector('video')?.pause())

function openInquiry(includeBrief) {
  const recipient = ['beyondthebuild22','gmail.com'].join('@')
  const subject = includeBrief && service.selectedIndex ? 'Project inquiry — ' + service.value : 'Project inquiry'
  const body = includeBrief ? '&body=' + encodeURIComponent(compose()) : ''
  window.location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + body
}
byId('email-me').hidden = false
byId('email-me').onclick = () => openInquiry(false)
byId('send-brief').onclick = () => {
  if (!validate()) return
  resetFeedback()
  feedback.textContent = 'If your email app doesn’t open, use Copy brief to save the text.'
  openInquiry(true)
}
