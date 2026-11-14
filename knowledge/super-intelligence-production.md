---
title: Super Intelligence Production
project:
  name: TROTZDEM
  repository: https://github.com/chpollin/TROTZDEM
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
status: draft
created: 2026-11-14
updated: 2026-11-14
language: en
generated-with: Claude Code (Claude Fable 5.2)
related: [songwriting-guidelines.md, video-pipeline-architecture.md, journal.md]
---

# Super Intelligence Production

Super Intelligence is a new song for the album with a code-only video. The operator chose the recording on 2026-11-14 from six takes generated in his Suno account. His acceptance of the video, of the context note and of publication is open.

## Core reading

The operator's starting point on 2026-11-14 was the injury of a human who has to accept that a science-fiction scenario is happening, who did not choose it and who is fascinated by it. In the conversation he confirmed one phrase as the core of the song, letting go at high speed. The song therefore moves from laughter through vertigo to consent in motion, and the last chorus replaces the sung "ha ha" with "And I am glad".

The operator's own reflections and a private chat among colleagues informed the reading. The chat stays out of the repository.

## Maintained sources

[suno-lyrics.txt](../video/super-intelligence/suno-lyrics.txt) carries the working lyrics with their structure and delivery tags, and [style-prompt.txt](../video/super-intelligence/style-prompt.txt) the music direction with the exclude field pop, clean vocals, polished and autotune. The operator decided that this song is English throughout and carries no dialect, which departs from the language rule in [songwriting-guidelines.md](songwriting-guidelines.md) for this song. Of the album features named there, the tagged lyrics carry two outbursts in capitals in the second chorus, a small whispered last line and the self-referential line "It wrote this line". The machine does not speak, by the operator's decision that the superintelligence stays silent, and the song has no collapse with broken-off words.

The style prompt departs from the album's genre core and its standard exclude list. It leads with trip-hop and grunge, describes the 8-bit motif instead of naming Nintendocore, and drops "clean vocals" from the exclusions, because a production review expected the genre name to pull the choruses towards metalcore and the exclusion to work against the close verse voice. Both expectations are a reviewer's judgement without a test.

Three figures carry the text. The speaker is the same person as sorcerer and as ant. The superintelligence stays silent and is recognisable only through what it does. A friend answers with "ha ha" and keeps laughing when the speaker stops.

The lyrics make no claim about AI research, so the song needs no `sources` entry at this stage. The teletext headline in the study, a computer beating a chess champion, alludes to Deep Blue and Kasparov in 1997. It has no read source yet and is checked or removed before publication.

## Intended sound

The operator named Massive Attack's Teardrop, a techno feeling and a grunge feeling as references. The working plan maps them onto the three states of the song. The verses keep a slow trip-hop pulse, the choruses bring distorted guitars for the injury, and the last chorus opens into a running bass drum at double time. A small 8-bit beep motif runs through all three, so that the genres read as one song. The motif is the pet's beep from the first verse, and it ties the song to the Nintendocore core of the album. These are intentions in the style prompt and say nothing about a recording.

## Treatment

The operator asked for a clip in the manner of a fast title-sequence montage on a music channel, with scenes from The Simpsons and other 1990s material. Existing programmes, their characters, theme music and channel logos are protected works, and the album stages its songs without real brands. The video therefore keeps the principle of the request and draws every channel itself. A silent study on a placeholder grid came first and was replaced by the full scene once the recording existed.

The stage is a television set late at night, staged in [scene.js](../video/super-intelligence/scene.js). A thumb on a remote zaps through eight invented channels, which are a flat cartoon with a "HA HA" speech bubble, a music channel with a caption block, a virtual pet in a plastic egg with three buttons, a sitcom with a laugh sign, a handheld game, a rave, a teletext page and a screensaver.

| Intended reading | Visible action | Continuity |
|---|---|---|
| The human is in control | The thumb presses, the remote's light answers, the channel changes | The channel number follows every press |
| Something silent has arrived | A small white mark sits in every channel at the same place and never blinks | Position and size of the mark stay fixed until the end |
| Care fails | The pet loses its hearts and becomes a gravestone | The same egg returns at the end |
| The speed exceeds the human | The set zaps by itself, the thumb leaves the remote, the cuts dissolve into one calm light | The mark stays sharp while the channels blur |
| It cannot be switched off | The thumb returns and switches the set off, the picture collapses, the mark stays lit | The mark outlives the picture |
| The relation is reversed | The set comes back on by itself, and the creature in the egg is a small human that beeps | The egg, its hearts and its buttons are unchanged |

Whether a viewer reads the white mark as the superintelligence is an intended reading. No viewer has been asked.

The dissolve during the fast zapping has a second reason. Cuts above three per second would flash across the whole picture, so the scene lowers their contrast as the rate rises, and the rave channel moves its light smoothly.

## How the treatment follows the song

The full scene adds four things to the table above. In each of the first two choruses the picture tears like damaged tape, the lyric leaves the subtitle box, and the camera pulls back on "an ant beneath your thumb" until the set is small in the room. In the second verse an ant carries a crumb across the remote, the thumb hangs above it and stays still, and afterwards the same white mark stands large over the whole room. In the bridge the channels dissolve into calm light, and "It wrote this line." types itself as the only line in the interface face. In the final chorus all channels race past in three rows and the remote drifts out of the frame. In the morning the set is off, a child brushes their teeth on tiptoe, and the mark sits where the standby light is.

Human lines are set in Redaction and the one machine sentence in Space Mono. The chorus uses a damaged Redaction grade in the first two choruses and the regular cut in the last. A line is shown from its onset to the next onset, so two lines never overlap, and the heaviest damage grades are not used, because both were known weaknesses of earlier videos.

## Recording and timing

The source is the official MP3 download of the chosen take, kept as `source/original.mp3` with its hash in `source/meta.json`. A WAV download was requested and did not arrive. The take runs at about 111 BPM, while the style prompt asked for 78, and Suno sang the written lyrics almost word for word.

[timeline.js](../video/super-intelligence/timeline.js) holds the line onsets, written from the forced alignment and checked against the free transcription and the vocal phrase starts of `source/timing-report.md`. Its header names every correction. The aligner failed across the instrumental break, so the four bridge lines are timed from the transcription and the phrase starts. The backing "(ha ha)" of the first two choruses and the whispered last "ha ha" could not be located and stay out of the picture. Three sung variants the transcription hears differently are listed there as listening items.

## Local build and checks

From `video/` the song renders with the existing environment.

```powershell
.venv\Scripts\python tools\prepare_local.py super-intelligence --language en
.venv\Scripts\python tools\render.py super-intelligence --workers 2 --phone
```

On 2026-11-14 the syntax checks of scene and timeline passed, and a repeatability check over seventeen times across the song returned identical frames in repeated order and in a fresh page. Stills from every section were inspected as contact sheets and two frames at larger size. Nobody has listened to the take against the picture, so perceptual sync is unverified. The export checks are recorded in the journal.

The album builder takes its line cues for the page from the raw forced alignment. The highlighted line on the album page can therefore be wrong in the bridge, where the alignment failed, while the video shows the corrected times.

## Album entry and publication boundary

`video/songs.json` carries the entry with a proposed context note, which names the arrived superintelligence as fiction, and `making.txt` holds the paragraph for the page. The teletext headline about a computer beating a chess champion rests on IBM's account of Deep Blue's 1997 match, which the entry lists as its source. The commits stay local. The release upload of the web encode and the push that publishes the page are the operator's.