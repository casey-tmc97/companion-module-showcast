import { combineRgb } from '@companion-module/base';
const WHITE = combineRgb(255, 255, 255);
const DARK = combineRgb(40, 40, 40);
const RED = combineRgb(200, 0, 0);
/**
 * Button presets. `label` is the connection's label, so variable references
 * keep working when the connection is not named "showcast".
 */
export function getPresets(label) {
    const elapsed = `$(${label}:recording_elapsed)`;
    const presets = {
        record_toggle: {
            type: 'simple',
            name: 'REC / STOP',
            keywords: ['record', 'recording', 'rec', 'stop'],
            style: {
                text: `REC\\n${elapsed}`,
                size: '14',
                color: WHITE,
                bgcolor: DARK,
            },
            previewStyle: {
                text: 'REC',
            },
            steps: [
                {
                    down: [{ actionId: 'record_toggle', options: {} }],
                    up: [],
                },
            ],
            feedbacks: [
                {
                    feedbackId: 'is_recording',
                    options: {},
                    style: {
                        text: `STOP\\n${elapsed}`,
                        color: WHITE,
                        bgcolor: RED,
                    },
                },
            ],
        },
    };
    const structure = [
        {
            id: 'recording',
            name: 'Recording',
            description: 'Record the output chosen in ShowCast (Settings > Timecode & Recorder). Needs ShowCast 1.1.15 or later.',
            definitions: ['record_toggle'],
        },
    ];
    return { structure, presets };
}
