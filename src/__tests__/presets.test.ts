import { getPresets } from '../presets'
import { getActions } from '../actions'
import { getFeedbacks } from '../feedbacks'

describe('getPresets', () => {
  const { structure, presets } = getPresets('showcast')
  const actions = getActions({ state: null, sendCommand: () => {} })
  const feedbacks = getFeedbacks({ state: null })

  test('every preset listed in the structure exists', () => {
    for (const section of structure) {
      for (const ref of section.definitions as string[]) {
        expect(presets[ref]).toBeDefined()
      }
    }
  })

  test('presets only use actions and feedbacks the module defines', () => {
    for (const preset of Object.values(presets)) {
      for (const step of preset!.steps) {
        for (const a of [...step.down, ...step.up]) expect(actions[a.actionId as string]).toBeDefined()
      }
      for (const f of preset!.feedbacks) expect(feedbacks[f.feedbackId as string]).toBeDefined()
    }
  })

  test('REC/STOP preset toggles recording on press', () => {
    const p = presets['record_toggle']!
    expect(p.type).toBe('simple')
    expect(p.steps).toHaveLength(1)
    expect(p.steps[0].down).toEqual([{ actionId: 'record_toggle', options: {} }])
    expect(p.steps[0].up).toEqual([])
  })

  test('REC/STOP preset shows REC, and STOP in red while recording', () => {
    const p = presets['record_toggle']!
    expect(p.style.text).toContain('REC')
    const fb = p.feedbacks.find((f) => f.feedbackId === 'is_recording') as any
    expect(fb).toBeDefined()
    expect(fb.style.text).toContain('STOP')
    expect(fb.style.bgcolor).toBe(0xc80000)
  })

  test('elapsed-time variable uses the connection label', () => {
    const renamed = getPresets('studio_cast').presets['record_toggle']!
    expect(renamed.style.text).toContain('$(studio_cast:recording_elapsed)')
    expect(renamed.style.text).not.toContain('$(showcast:')
  })
})
