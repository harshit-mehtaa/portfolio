(() => {
  const {classify, types} = ProjectPlanner
  const dialog = byId('planner')
  const ideaForm = byId('idea-form')
  const idea = byId('idea')
  const fieldset = byId('scope')
  const type = byId('plan-type')
  const answer = byId('answer')
  const question = byId('question')
  const hint = byId('plan-hint')
  const fields = byId('plan-fields')
  const examples = [
    'We keep answering the same questions by email. Could a chatbot use our help articles to answer customers and link to the right page?',
    'Every Friday I merge Excel sheets from three stores. I’d like one dashboard where I can compare weekly sales.',
    'Our clients want to explore the rooms before we renovate their apartment and watch a short film.'
  ]
  const chips = [...dialog.querySelectorAll('.examples button')]
  const custom = examples.length
  // Each example and the visitor's idea have their own in-memory edits.
  const plans = [...examples, ''].map(text => ({
    text, suggestedFor: null, selected: null, edits: new Map()
  }))
  let current = 0
  for (const [key, config] of Object.entries(types)) {
    type.add(new Option(config.title, key))
  }

  function rememberEdits() {
    const plan = plans[current]
    if (!plan.selected) return
    plan.edits.set(plan.selected, {
      checked: [...fieldset.querySelectorAll('input')].map(input => input.checked),
      answer: answer.value
    })
  }
  function showScope() {
    const plan = plans[current]
    plan.selected = type.value
    const saved = plan.edits.get(type.value)
    const config = types[type.value]
    for (const row of fieldset.querySelectorAll('label')) row.remove()
    config.scope.forEach((item, index) => {
      const label = document.createElement('label')
      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.checked = saved ? saved.checked[index] : index < 3
      checkbox.value = item
      label.append(checkbox, item)
      fieldset.append(label)
    })
    question.textContent = config.question
    answer.value = saved?.answer || ''
    updateHint()
  }
  function updateHint() {
    hint.textContent = type.value === 'general'
      ? 'No clear match. Choose a type or start with these planning steps.'
      : ''
    hint.hidden = !hint.textContent
  }
  function selectChip() {
    chips.forEach((chip, i) => chip.setAttribute('aria-pressed', i === current))
    byId('clear-idea').textContent = current !== custom && plans[custom].text ? 'Resume draft' : 'Clear'
  }
  function showSuggestion(scroll) {
    const plan = plans[current]
    if (plan.suggestedFor !== plan.text) {
      plan.selected = classify(plan.text)
      plan.suggestedFor = plan.text
    }
    type.value = plan.selected
    fields.hidden = false
    showScope()
    if (!scroll) return
    byId('plan-label').focus({preventScroll:true})
    dialog.scrollTop = byId('plan-result').offsetTop - dialog.querySelector('.dialog-head').offsetHeight
  }
  function invalidate() {
    fields.hidden = true
    hint.hidden = false
    hint.textContent = 'Choose “Suggest a scope” to see a plan for your idea.'
  }
  function switchIdea(index, scroll) {
    current = index
    selectChip()
    idea.setCustomValidity('')
    const plan = plans[current]
    idea.value = plan.text
    if (index === custom && plan.text !== plan.suggestedFor) {
      invalidate()
      idea.focus()
    } else {
      showSuggestion(scroll)
    }
  }
  chips.forEach((chip, i) => {
    chip.onclick = () => switchIdea(i, true)
  })
  byId('clear-idea').onclick = () => {
    // Clearing an example should never discard a visitor's draft.
    if (current === custom) {
      plans[custom] = {text:'', suggestedFor:null, selected:null, edits:new Map()}
    }
    switchIdea(custom, false)
    idea.focus()
  }
  idea.oninput = () => {
    current = custom
    plans[current].text = idea.value
    idea.setCustomValidity('')
    selectChip()
    invalidate()
  }
  answer.oninput = rememberEdits
  fieldset.onchange = rememberEdits
  ideaForm.onsubmit = event => {
    event.preventDefault()
    if (!idea.value.trim()) {
      idea.setCustomValidity('Describe your project or pick an example.')
      idea.reportValidity()
      return
    }
    showSuggestion(true)
  }
  type.onchange = showScope

  function draft() {
    const items = [...fieldset.querySelectorAll('input:checked')].map(box => '- ' + box.value)
    const parts = [idea.value.trim()]
    if (type.value !== 'general') parts.push('Proposed project — ' + types[type.value].title)
    if (items.length) parts.push('First version\n' + items.join('\n'))
    parts.push((answer.value.trim() ? '' : 'Open question\n') + question.textContent)
    if (answer.value.trim()) parts.push(answer.value.trim())
    return parts.join('\n\n')
  }
  byId('use-plan').onclick = () => usePlannerBrief(types[type.value].service, draft())
  byId('save-plan').onclick = () => {
    const url = URL.createObjectURL(new Blob([draft() + '\n'], {type:'text/plain;charset=utf-8'}))
    const link = document.createElement('a')
    link.href = url
    link.download = 'project-brief.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 30000)
  }
  // A worked example makes the first visit useful without any typing.
  switchIdea(0, false)
})()
