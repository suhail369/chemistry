import { parent as t } from '../text/en'
import { allVoices, pickVoice, setVoiceSettings, speak, SPEEDS, useVoice, useVoiceSettings, voiceChoices, voiceCountry, voiceName, type Speed, type VoiceSettings } from './speech'

/** The voice and speed for everyone who plays on this device. Every tap says the same sample, so choices are easy to compare. */
export function VoicePicker() {
  const now = useVoice() // Shows new voices as soon as the device has loaded them.
  const { voice, speed } = useVoiceSettings()
  const voices = voiceChoices(allVoices())
  const auto = pickVoice(allVoices())
  // A chosen voice can be removed from the device. The site then chooses, and this shows it.
  const chosen = voice === now ? voice : null
  const set = (change: Partial<VoiceSettings>) => { setVoiceSettings(change); speak(t.voiceSample) }
  return (
    <section className="plain-card voice-card">
      <h2>{t.voiceTitle}</h2>
      <p>{t.voiceIntro}</p>
      <fieldset><legend>{t.voicePick}</legend>
        <div className="choices">
          <button type="button" className="pick-words pick-voice" aria-pressed={chosen === null} onClick={() => set({ voice: null })}>{t.voiceAuto}{auto && <small>{t.voiceNow(voiceName(auto))}</small>}</button>
          {voices.map((v) => (
            <button key={v.voiceURI} type="button" className="pick-words pick-voice" aria-pressed={chosen === v.voiceURI} onClick={() => set({ voice: v.voiceURI })}>{voiceName(v)}<small>{t.accent[voiceCountry(v)] ?? t.accentOther}</small></button>
          ))}
        </div>
      </fieldset>
      <fieldset><legend>{t.voiceSpeed}</legend>
        <div className="choices">
          {(Object.keys(SPEEDS) as Speed[]).map((s) => <button key={s} type="button" className="pick-words" aria-pressed={speed === s} onClick={() => set({ speed: s })}>{t.speed[s]}</button>)}
        </div>
      </fieldset>
    </section>
  )
}
