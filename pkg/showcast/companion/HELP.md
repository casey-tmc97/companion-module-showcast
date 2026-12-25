# ShowCast

Control ShowCast presentation software via TCP.

## Setup

1. In ShowCast, go to **Edit → Network Settings** and enable the TCP server (default port 5100).
2. In Companion, add a **ShowCast** connection and enter the host, port, and password (leave password blank if none is set).

## Actions

| Action | Description |
|--------|-------------|
| Go Live & Advance | Go live with the current page and advance the rundown |
| Page Back | Step back one page |
| Clear Live | Clear the live output |
| Go Live: Specific Page | Go live with a specific page by UUID |
| Rundown: Next | Advance the rundown cursor |
| Rundown: Go To Index | Jump to a specific rundown index (0-based) |
| Audio: Play Playlist | Start a specific playlist |
| Audio: Stop All | Stop all audio playback |
| Scheduler: Start | Start the scheduler |
| Scheduler: Stop | Stop the scheduler |
| Output: Blank | Blank a specific output |
| Output: Unblank | Unblank a specific output |
| Recording: Start | Start recording the output chosen in ShowCast's Timecode & Recorder settings |
| Recording: Stop | Stop recording and finalize the file |
| Recording: Toggle | Start recording if stopped, stop if recording |
| Refresh State | Request a fresh state push from ShowCast |

## Feedbacks

| Feedback | Condition |
|----------|-----------|
| Page Is Live | A page is currently live |
| Audio Playing | Audio is currently playing |
| Scheduler Running | The scheduler is active |
| Output Blanked | A specific output is blanked |
| Recording | ShowCast is recording (red) |
| LTC Locked | ShowCast is receiving LTC timecode (green) |

## Presets

| Preset | Description |
|--------|-------------|
| Recording → REC / STOP | One button that starts and stops recording. Shows REC and the elapsed time, and turns red showing STOP while recording. |

## Variables

| Variable | Description |
|----------|-------------|
| `$(showcast:live_page_name)` | Name of the current live page |
| `$(showcast:live_page_id)` | UUID of the current live page |
| `$(showcast:rundown_position)` | Current rundown position (1-based) |
| `$(showcast:rundown_total)` | Total rundown items |
| `$(showcast:rundown_current_name)` | Name of the current rundown item |
| `$(showcast:audio_track_name)` | Currently playing track name |
| `$(showcast:audio_playing)` | Whether audio is playing (true/false) |
| `$(showcast:scheduler_running)` | Whether the scheduler is active (true/false) |
| `$(showcast:recording_active)` | Whether ShowCast is recording (true/false) |
| `$(showcast:recording_elapsed)` | Length of the current recording (H:MM:SS) |
| `$(showcast:recording_file)` | File name of the current recording |
| `$(showcast:recording_message)` | Last recorder message, e.g. why a recording could not start |
| `$(showcast:ltc_locked)` | Whether LTC is being received (true/false) |
| `$(showcast:ltc_timecode)` | Incoming LTC timecode (HH:MM:SS;FF), empty when not locked |

## Recording

Recording and LTC need ShowCast 1.1.15 or later. Which output is recorded, the folder and the codec are set in ShowCast under **Settings → Timecode & Recorder**. For a single REC/STOP button, drag the **REC / STOP** preset from the **Recording** section onto a button.
