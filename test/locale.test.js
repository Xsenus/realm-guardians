import test from 'node:test'
import assert from 'node:assert/strict'
import { languageOf } from '../src/locale.js'

test('portal language overrides browser locale, including regional tags', () => {
  assert.equal(languageOf('en', 'ru-RU'), 'en')
  assert.equal(languageOf('RU_ru', 'en'), 'ru')
  assert.equal(languageOf('tr', 'ru'), 'en')
})

test('language fallback without the portal', () => {
  assert.equal(languageOf(undefined, 'en-GB'), 'en')
  assert.equal(languageOf('', 'ru-RU'), 'ru')
  assert.equal(languageOf(), 'ru')
})
