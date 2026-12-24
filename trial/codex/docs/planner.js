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
    'Our support team spends hours answering the same questions. We want customers to find answers in our help articles and see the source.',
    'We want to compare weekly sales from each store in one dashboard. Managers currently send Excel sheets.',
    'Our clients want to explore the rooms before we renovate their apartment and watch a short film.'
  ]
  const chips = [...dialog.querySelectorAll('.examples button')]
  for (const [key, config] of Object.entries(types)) {
    type.add(new Option(config.title, key))
  }

  function showScope() {
    const config = types[type.value]
    for (const row of fieldset.querySelectorAll('label')) row.remove()
    config.scope.forEach((item, index) => {
      const label = document.createElement('label')
      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.checked = index < 3
      checkbox.value = item
      label.append(checkbox, item)
      fieldset.append(label)
    })
    question.textContent = config.question
    answer.value = ''
    updateHint()
  }
  function updateHint() {
    hint.textContent = type.value === 'general'
      ? 'No clear match. Choose a type or start with these planning steps.'
      : ''
    hint.hidden = !hint.textContent
  }
  let lastIdea
  function showSuggestion(scroll) {
    // Keep edits to the checklist and answer on a repeat click.
    if (idea.value !== lastIdea) {
      lastIdea = idea.value
      type.value = classify(idea.value)
      showScope()
    } else {
      updateHint()
    }
    fields.hidden = false
    chips.forEach((chip, i) => chip.setAttribute('aria-pressed', idea.value === examples[i]))
    if (scroll) {
      byId('plan-label').focus({preventScroll:true})
      if (matchMedia('(max-width: 760px)').matches) {
        dialog.scrollTop = byId('plan-result').offsetTop - dialog.querySelector('.dialog-head').offsetHeight
      }
    }
  }
  function invalidate() {
    idea.setCustomValidity('')
    fields.hidden = true
    hint.hidden = false
    hint.textContent = 'Choose “Suggest a scope” to see a plan for your idea.'
    chips.forEach(chip => chip.setAttribute('aria-pressed', 'false'))
  }
  chips.forEach((button, index) => {
    button.onclick = () => {
      idea.setCustomValidity('')
      idea.value = examples[index]
      showSuggestion(true)
    }
  })
  byId('clear-idea').onclick = () => {
    idea.value = ''
    lastIdea = undefined
    answer.value = ''
    invalidate()
    idea.focus()
  }
  idea.oninput = invalidate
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
  idea.value = examples[0]
  showSuggestion(false)
  if (location.hash === '#planner' && dialog.showModal) dialog.showModal()
})()
