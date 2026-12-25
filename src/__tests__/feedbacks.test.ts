import { getFeedbacks } from '../feedbacks'
import type { ShowCastState } from '../types'

function makeState(overrides: Partial<ShowCastState> = {}): ShowCastState {
  return {
    page: null,
    rundown: { pos: 0, total: 0, currentName: '' },
    audio: { playing: false, trackName: '', positionMs: 0, durationMs: 0, playlists: [] },
    video: { playing: false, trackName: '', positionMs: 0, durationMs: 0 },
    outputs: [{ id: 'out-1', name: 'Main', blanked: false, livePage: null }],
    selectedOutputName: '',
    pageTimer: { active: false, remainingMs: 0, durationMs: 0 },
    ...overrides,
  }
}

function makeInstance(state: ShowCastState | null) {
  return { state } as any
}

function evalFeedback(
  feedbacks: ReturnType<typeof getFeedbacks>,
  id: string,
  options: Record<string, unknown> = {},
): boolean {
  const def = feedbacks[id] as any
  return def.callback({ options }, {})
}

describe('getFeedbacks', () => {
  test('page_is_live: true when state.page is not null', () => {
    const state = makeState({ page: { id: 'p1', name: 'Slide 1' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_is_live')).toBe(true)
  })

  test('page_is_live: false when state.page is null', () => {
    const state = makeState({ page: null })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_is_live')).toBe(false)
  })

  test('page_is_live: false when state is null', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(null)), 'page_is_live')).toBe(false)
  })

  test('page_name_is_live: true when page name matches', () => {
    const state = makeState({ page: { id: 'p1', name: 'Welcome' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_name_is_live', { pageName: 'Welcome' })).toBe(true)
  })

  test('page_name_is_live: true when name match is case-insensitive', () => {
    const state = makeState({ page: { id: 'p1', name: 'Welcome' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_name_is_live', { pageName: 'welcome' })).toBe(true)
  })

  test('page_name_is_live: false when page name does not match', () => {
    const state = makeState({ page: { id: 'p1', name: 'Welcome' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_name_is_live', { pageName: 'Goodbye' })).toBe(false)
  })

  test('page_name_is_live: true when UUID matches', () => {
    const state = makeState({ page: { id: 'abc-123', name: 'Welcome' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_name_is_live', { pageName: 'abc-123' })).toBe(true)
  })

  test('page_name_is_live: false when no page is live', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(makeState())), 'page_name_is_live', { pageName: 'Welcome' })).toBe(false)
  })

  test('audio_is_playing: true when audio.playing is true', () => {
    const state = makeState({ audio: { playing: true, trackName: 'Track', positionMs: 0, durationMs: 0, playlists: [] } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'audio_is_playing')).toBe(true)
  })

  test('audio_is_playing: false when audio.playing is false', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(makeState())), 'audio_is_playing')).toBe(false)
  })

  test('video_is_playing: true when video.playing is true', () => {
    const state = makeState({ video: { playing: true, trackName: 'Countdown', positionMs: 0, durationMs: 10000 } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'video_is_playing')).toBe(true)
  })

  test('video_is_playing: false when video.playing is false', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(makeState())), 'video_is_playing')).toBe(false)
  })

  test('output_is_blanked: true when output with matching name is blanked', () => {
    const state = makeState({ outputs: [{ id: 'out-1', name: 'Main', blanked: true }] })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'output_is_blanked', { outputName: 'Main' })).toBe(true)
  })

  test('output_is_blanked: true when name match is case-insensitive', () => {
    const state = makeState({ outputs: [{ id: 'out-1', name: 'Main', blanked: true }] })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'output_is_blanked', { outputName: 'main' })).toBe(true)
  })

  test('output_is_blanked: false when matching output is not blanked', () => {
    const state = makeState({ outputs: [{ id: 'out-1', name: 'Main', blanked: false }] })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'output_is_blanked', { outputName: 'Main' })).toBe(false)
  })

  test('output_is_blanked: false when name does not match any output', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(makeState())), 'output_is_blanked', { outputName: 'Nonexistent' })).toBe(false)
  })

  test('output_is_blanked: false when state is null', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(null)), 'output_is_blanked', { outputName: 'Main' })).toBe(false)
  })

  test('page_live_on_output: true when output matches and livePage UUID matches', () => {
    const state = makeState({
      outputs: [{ id: 'out-1', name: 'Main', blanked: false, livePage: { id: 'abc-123', name: 'Slide 1' } }],
    })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_live_on_output', { outputId: 'out-1', pageId: 'abc-123' })).toBe(true)
  })

  test('page_live_on_output: true with case-insensitive UUID match', () => {
    const state = makeState({
      outputs: [{ id: 'out-1', name: 'Main', blanked: false, livePage: { id: 'ABC-123', name: 'Slide 1' } }],
    })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_live_on_output', { outputId: 'out-1', pageId: 'abc-123' })).toBe(true)
  })

  test('page_live_on_output: false when livePage is null (nothing live)', () => {
    const state = makeState({
      outputs: [{ id: 'out-1', name: 'Main', blanked: false, livePage: null }],
    })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_live_on_output', { outputId: 'out-1', pageId: 'abc-123' })).toBe(false)
  })

  test('page_live_on_output: false when UUID does not match', () => {
    const state = makeState({
      outputs: [{ id: 'out-1', name: 'Main', blanked: false, livePage: { id: 'abc-123', name: 'Slide 1' } }],
    })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_live_on_output', { outputId: 'out-1', pageId: 'xyz-999' })).toBe(false)
  })

  test('page_live_on_output: false when output ID does not match any output', () => {
    const state = makeState({
      outputs: [{ id: 'out-1', name: 'Main', blanked: false, livePage: { id: 'abc-123', name: 'Slide 1' } }],
    })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'page_live_on_output', { outputId: 'out-9', pageId: 'abc-123' })).toBe(false)
  })

  test('page_live_on_output: false when state is null', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(null)), 'page_live_on_output', { outputId: 'out-1', pageId: 'abc-123' })).toBe(false)
  })
})

describe('getFeedbacks: recording and LTC', () => {
  test('is_recording: true while recording', () => {
    const state = makeState({ recording: { active: true, elapsedMs: 1000, fileName: 'a.mov', message: '' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'is_recording')).toBe(true)
  })

  test('is_recording: false when stopped', () => {
    const state = makeState({ recording: { active: false, elapsedMs: 0, fileName: '', message: '' } })
    expect(evalFeedback(getFeedbacks(makeInstance(state)), 'is_recording')).toBe(false)
  })

  test('is_recording: false when ShowCast sends no recording state', () => {
    expect(evalFeedback(getFeedbacks(makeInstance(makeState())), 'is_recording')).toBe(false)
    expect(evalFeedback(getFeedbacks(makeInstance(null)), 'is_recording')).toBe(false)
  })

  test('ltc_locked: follows ltc.locked', () => {
    const locked = makeState({ ltc: { locked: true, timecode: '01:00:00;00' } })
    const unlocked = makeState({ ltc: { locked: false, timecode: '' } })
    expect(evalFeedback(getFeedbacks(makeInstance(locked)), 'ltc_locked')).toBe(true)
    expect(evalFeedback(getFeedbacks(makeInstance(unlocked)), 'ltc_locked')).toBe(false)
    expect(evalFeedback(getFeedbacks(makeInstance(makeState())), 'ltc_locked')).toBe(false)
  })
})
