import { combineRgb } from '@companion-module/base';
export function getFeedbacks(instance) {
    const outputChoices = instance.state?.outputs.map((o) => ({ id: o.id, label: o.name })) ?? [];
    return {
        page_is_live: {
            type: 'boolean',
            name: 'Page Is Live',
            description: 'Active when a page is currently live on the selected output',
            defaultStyle: {
                bgcolor: combineRgb(0, 180, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [],
            callback: () => instance.state?.page !== null && instance.state?.page !== undefined,
        },
        page_name_is_live: {
            type: 'boolean',
            name: 'Specific Page Is Live',
            description: 'Active when the specified page is currently live on the selected output (match by name or UUID)',
            defaultStyle: {
                bgcolor: combineRgb(0, 180, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [
                {
                    type: 'textinput',
                    id: 'pageName',
                    label: 'Page Name or UUID',
                    default: '',
                },
            ],
            callback: (feedback) => {
                const input = feedback.options['pageName'].trim().toLowerCase();
                const page = instance.state?.page;
                if (!page)
                    return false;
                return page.name.toLowerCase() === input || page.id.toLowerCase() === input;
            },
        },
        audio_is_playing: {
            type: 'boolean',
            name: 'Audio Playing',
            description: 'Active when any audio channel is playing',
            defaultStyle: {
                bgcolor: combineRgb(0, 180, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [],
            callback: () => instance.state?.audio.playing === true,
        },
        video_is_playing: {
            type: 'boolean',
            name: 'Video Playing',
            description: 'Active when a video is currently playing on the selected output',
            defaultStyle: {
                bgcolor: combineRgb(0, 180, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [],
            callback: () => instance.state?.video.playing === true,
        },
        page_live_on_output: {
            type: 'boolean',
            name: 'Page Live on Output',
            description: 'Active when the specified page UUID is currently live on the selected output',
            defaultStyle: {
                bgcolor: combineRgb(0, 180, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [
                {
                    type: 'dropdown',
                    id: 'outputId',
                    label: 'Output',
                    default: '',
                    choices: outputChoices,
                },
                {
                    type: 'textinput',
                    id: 'pageId',
                    label: 'Page UUID',
                    default: '',
                },
            ],
            callback: (feedback) => {
                const outputId = feedback.options['outputId'];
                const pageId = feedback.options['pageId'].trim().toLowerCase();
                const output = instance.state?.outputs.find((o) => o.id === outputId);
                if (!output?.livePage)
                    return false;
                return output.livePage.id.toLowerCase() === pageId;
            },
        },
        is_recording: {
            type: 'boolean',
            name: 'Recording',
            description: 'Active while ShowCast is recording an output to a local file',
            defaultStyle: {
                bgcolor: combineRgb(200, 0, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [],
            callback: () => instance.state?.recording?.active === true,
        },
        ltc_locked: {
            type: 'boolean',
            name: 'LTC Locked',
            description: 'Active while ShowCast is receiving and decoding LTC timecode',
            defaultStyle: {
                bgcolor: combineRgb(0, 180, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [],
            callback: () => instance.state?.ltc?.locked === true,
        },
        output_is_blanked: {
            type: 'boolean',
            name: 'Output Blanked',
            description: 'Active when the specified output is blanked',
            defaultStyle: {
                bgcolor: combineRgb(200, 0, 0),
                color: combineRgb(255, 255, 255),
            },
            options: [
                {
                    type: 'textinput',
                    id: 'outputName',
                    label: 'Output Name',
                    default: '',
                },
            ],
            callback: (feedback) => {
                const outputName = feedback.options['outputName'].trim().toLowerCase();
                const output = instance.state?.outputs.find((o) => o.name.toLowerCase() === outputName);
                return output?.blanked === true;
            },
        },
    };
}
