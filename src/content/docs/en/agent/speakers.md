---

title: Speakers
description: How Nestor tells who is speaking on a satellite, recognises enrolled voices, and confirms sensitive actions.
---

A satellite belongs to a room, not a person.

## Who is speaking

| Source  | When                                      | Allows                                                                                             |
| ------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| account | Telegram, the admin: the channel signs in | everything the person may do                                                                       |
| voice   | a satellite, and the voice is enrolled    | personal answers, their own data read aloud                                                        |
| name    | the person says who they are              | personal answers; their own data is sent in writing                                                |
| unknown | a satellite, no voice recognised          | what anyone in the household may do: the home, timers, shared lists, messages signed with the room |

For a personal request ("remind me"), the agent asks who is speaking. A name said holds for the later
turns in the same voice, and another voice is unknown again; several people can each give their name.
A name said too briefly to give a voice takes the voice of the next turn. A turn that gives no voice
(typed, too short) keeps the last name said, as every turn does without a speaker model.

## Voice recognition

Recognition runs on the server, adding no delay. Install `nestor-home[voice-id]` and name a speaker
model (downloaded on first start); without one, satellite speakers are unknown.

```yaml
models:
  ears:
    type: speaker
    provider: sherpa-onnx
    model: 3dspeaker-campplus-zh-en

voices:
  embedder: ears
```

| `model`                              | false rejects, near | false rejects, far | given to someone else, far | other voices set aside, far | per turn | size  |
| ------------------------------------ | ------------------- | ------------------ | -------------------------- | --------------------------- | -------- | ----- |
| `3dspeaker-campplus-zh-en` (default) | 3.9 %               | 32 %               | 4 %                        | 29 %                        | 62 ms    | 28 MB |
| `titanet-small`                      | 4.8 %               | 55 %               | 21 %                       | 14 %                        | 47 ms    | 40 MB |
| `3dspeaker-eres2net`                 | 4.1 %               | 48 %               | 20 %                       | 13 %                        | 165 ms   | 26 MB |

A satellite usually hears people from across the room, with a TV on. The far columns are read speech
played in a simulated room with reverberation, another voice and noise. A voice the model misses stays
unknown and costs one question; one given to someone else is worse, which is why CAM++ is the default.
Per turn on one CPU thread. `voices.threshold` overrides the model's threshold. "Other voices set
aside" is what a satellite following one person ignores ([Following one voice](/docs/voice/#following-one-voice)):
each model is set so that one second of the person followed is taken for someone else once in twenty.

## Enrolling a voice

A person records their voice in the admin, signed in to their account: their page, **Record my
voice**, then five sentences read into the browser's microphone, on a computer or a phone. Needs https
or localhost. An owner records it for someone without an account. Never on a satellite: asked aloud,
Nestor says where to do it.

Nestor keeps a voiceprint, never the audio, outside the journal: deleting it is final.

With **Learn over time**, clearly recognised turns add to the voiceprint (up to 50 samples, 20 per
room), never a turn whose speaker was only named; correcting the speaker undoes a wrong one. It is
off by default: from a far microphone in a noisy room, learned turns let other voices in more often
than they help. Turn it on when recording or later on the person's page, which also offers
**Forget what was learned** and **Forget my voice**.

## Sensitive actions

A voice or a name never proves who speaks, and a satellite stands for its room, never for a person.
So where an action is asked decides what it needs:

| Asked                                                              | `sensitive`                                                                                           | `restricted`                            |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | --------------------------------------- |
| on a satellite                                                     | done at once, whoever speaks                                                                          | refused: ask for it from your account   |
| on a satellite, after an answer, without the wake word             | the person confirms on their account; done at once if the listening filter says it was said to Nestor | refused                                 |
| on a satellite, on someone's own data (their mail, their calendar) | the person confirms on their account                                                                  | refused                                 |
| on one's own account (a messaging app, the admin's chat)           | the person confirms in the conversation                                                               | the person confirms in the conversation |
| by an alert                                                        | the person confirms in writing                                                                        | the person confirms in writing          |

Once a satellite has answered, the conversation stays open: what it hears next may be people talking
to each other, so it vouches for it only when the [listening filter](/docs/voice/#the-listening-filter)
clearly says it was said to Nestor.

To confirm, the person answers on their account, in writing or under **Ongoing** in the admin. Asked
in a conversation on their account, Nestor asks right there, and only their next message can confirm
it, never the model by itself. It then runs where it was asked; after five minutes without an answer,
nothing happens.

By default, locks, the alarm, garages, gates and doors are sensitive; lights, heating, messages and
alerts are not. Nothing is restricted until you list it under `never_from_satellites`, for
[Home Assistant](/docs/home/#sensitive-actions), an [MCP server](/docs/tools/#a-server-in-the-configuration)
or an [executor](/docs/executors/#common-settings).
