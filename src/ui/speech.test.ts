import { describe, expect, it } from 'vitest'
import { pickVoice, readVoiceSettings, toPlain, toSpoken, voiceChoices, voiceCountry, voiceName } from './speech'

describe('words for the voice', () => {
  it('says a symbol as letters', () => {
    expect(toSpoken("so it's [Pb].")).toBe("so it's P, B.")
    expect(toPlain("so it's [Pb].")).toBe("so it's Pb.")
  })
  it('says the metal lead like "led", and leaves other words alone', () => {
    expect(toSpoken("Lead's old name. Many car batteries have lead inside.")).toBe("Led's old name. Many car batteries have led inside.")
    expect(toSpoken('A leader is leading.')).toBe('A leader is leading.')
  })
})

const voice = (name: string, lang: string, localService = true, voiceURI = `${name}/${lang}`) => ({ name, lang, localService, voiceURI, default: false }) as SpeechSynthesisVoice

describe('choosing a voice', () => {
  const samantha = voice('Samantha (English (US))', 'en-US'), daniel = voice('Daniel (English (UK))', 'en-GB'), rishi = voice('Rishi (English (India))', 'en_IN')
  const online = voice('Google UK English Female', 'en-GB', false), hindi = voice('Lekha', 'hi-IN'), joke = voice('Zarvox', 'en-US')
  const all = [joke, online, samantha, hindi, daniel, rishi]

  it('picks Indian English, then British, when nobody has chosen', () => {
    expect(pickVoice(all)).toBe(rishi)
    expect(pickVoice([samantha, daniel])).toBe(daniel)
    expect(pickVoice([])).toBeUndefined()
  })
  it('uses the chosen voice, and chooses for itself once that voice is gone', () => {
    expect(pickVoice(all, samantha.voiceURI)).toBe(samantha)
    expect(pickVoice([daniel, joke], samantha.voiceURI)).toBe(daniel)
  })
  it('never uses a voice that needs the internet or speaks another language, even if chosen', () => {
    expect(pickVoice(all, online.voiceURI)).toBe(rishi)
    expect(pickVoice(all, hindi.voiceURI)).toBe(rishi)
  })
  it('offers each good voice once, without joke voices', () => {
    expect(voiceChoices([...all, voice('Daniel', 'en-GB', true, 'again')])).toEqual([rishi, daniel, samantha])
    // A joke voice is better than silence, but is still not offered.
    expect(voiceChoices([joke])).toEqual([])
    expect(pickVoice([joke])).toBe(joke)
    // Part of a joke name inside a real one does no harm.
    expect(voiceChoices([voice('Florence', 'en-GB')])).toHaveLength(1)
  })
  it('keeps the name short, and says where it is from', () => {
    expect([daniel, voice('Microsoft Heera - English (India)', 'en-IN'), voice('Daniel (Enhanced)', 'en-GB'), voice('English India', 'en-IN')].map(voiceName)).toEqual(['Daniel', 'Microsoft Heera', 'Daniel (Enhanced)', 'English India'])
    expect([rishi, voice('Plain', 'en')].map(voiceCountry)).toEqual(['IN', ''])
  })
  it('survives a damaged saved choice', () => {
    const standard = { voice: null, speed: 'normal' }
    for (const bad of [null, '', '{', 'null', '7', '{"voice":7,"speed":"toString"}']) expect(readVoiceSettings(bad)).toEqual(standard)
    expect(readVoiceSettings('{"voice":"a","speed":"slow"}')).toEqual({ voice: 'a', speed: 'slow' })
  })
})
