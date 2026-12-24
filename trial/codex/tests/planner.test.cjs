const test = require('node:test')
const assert = require('node:assert/strict')
const {classify, types} = require('../docs/planner-model.js')

const requests = [
  ['assistant', 'Could you put a chatbot on our website?'],
  ['assistant', 'Let staff ask questions about the handbook and read the source.'],
  ['routing', 'Can we classify incoming support emails by topic?'],
  ['summaries', 'I want a quick digest of the decisions from each meeting.'],
  ['extraction', 'Please read the totals from all of our supplier invoices.'],
  ['reporting', 'Show all locations on a sales dashboard.'],
  ['reporting', 'We want to track our expenses.'],
  ['booking', 'Can people book salon appointments on our website?'],
  ['commerce', 'We want an ecommerce website for clothes.'],
  ['operations', 'Is inventory running low in any of our shops?'],
  ['website', 'A new homepage for my design portfolio.'],
  ['tour', 'I want buyers to walk through the apartment in 3D.'],
  ['film', 'Our studio needs a short 4K promotional film.'],
  ['both', 'An interactive tour and a video for my property.'],
  ['general', 'Can you help my company with AI?'],
  ['general', ''],
  ['general', 'Zucchini muffins']
]
for (const [expected, text] of requests) {
  test(text || 'empty request', () => assert.equal(classify(text), expected))
}
test('each option produces a usable brief', () => {
  for (const type of Object.values(types)) {
    assert.ok(type.service && type.title && type.question)
    assert.ok(type.scope.length >= 3)
  }
})
