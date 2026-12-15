---

title: Configuration
description: The map of nestor.yaml, the files beside it, and how a change takes effect.
---

Nestor is set in one file, `nestor.yaml`, written by `nestor init`.

## The files

| File          | Holds                                                                        | Written by                       |
| ------------- | ---------------------------------------------------------------------------- | -------------------------------- |
| `nestor.yaml` | who lives here, which models, which channels                                 | `nestor init`, you, or the admin |
| `.env`        | the keys the configuration calls with `${NAME}`, readable by you only        | `nestor init`, then you          |
| `state/`      | the database: journal, memories, accounts, paired devices, the secrets vault | Nestor (its `data_dir`)          |

Nestor reads the current folder, or `nestor -c <file>`. The environment wins over `.env`. Back up
`state/` and `.env` together: one holds the secrets, the other their key.

## The sections

Only `persona`, `household`, `models` and `channels` are required.

| Section      | Sets                                                                        | Page                                                 |
| ------------ | --------------------------------------------------------------------------- | ---------------------------------------------------- |
| `persona`    | the assistant’s name and character, the household’s languages and time zone | [Languages and time](#languages-and-time)            |
| `household`  | the people, and the accounts channels recognise them by                     | [The household](#the-household)                      |
| `models`     | every model, under names you choose                                         | [Models](/docs/models/)                              |
| `agent`      | which model holds each role                                                 | [Roles](/docs/models/#roles)                         |
| `memory`     | how much each turn recalls, search by meaning                               | [Memory](/docs/agent/memory/)                        |
| `channels`   | the admin’s chat, messaging apps, satellites                                | [Channels](/docs/channels/), [Voice](/docs/voice/)   |
| `home`       | Home Assistant: who is home, in which room, its actions                     | [Home](/docs/home/)                                  |
| `tools`      | web search, weather, maps, MCP servers                                      | [Tools](/docs/tools/)                                |
| `executors`  | agents that take on longer tasks                                            | [Executors](/docs/executors/)                        |
| `initiative` | quiet hours, and where to speak when it only knows someone is home          | [Initiative](/docs/agent/initiative/)                |
| `voices`     | the speaker model that recognises who speaks to a satellite                 | [Speakers](/docs/agent/speakers/)                    |
| `alerts`     | the model that sorts incoming items for the alerts                          | [Initiative](/docs/agent/initiative/#alerts)         |
| `connectors` | the services the admin connects accounts to; every installed one by default | [Accounts](/docs/accounts/)                          |
| `inbound`    | news feeds, web pages and webhooks that ring alerts                         | [Tools](/docs/tools/)                                |
| `admin`      | the admin’s address and port; without it, there is no admin                 | [The admin](#the-admin)                              |
| `updates`    | whether the admin says when a newer release is out                          | [Updates](/docs/updates/)                            |
| `prices`     | where a call’s price comes from when the provider does not say              | [Costs](/docs/costs/)                                |
| `ice`        | the STUN and TURN servers voice, cameras and calls reach Nestor through     | [Reaching Nestor live](/docs/satellites/reach-live/) |

## The household

```yaml
household:
  - id: alex
    name: Alex
    accounts: ["telegram:123456789"]
  - id: sam
    name: Sam
    accounts: ["telegram:987654321"]
    may_message: [alex]
```

| Key           | What it does                                                                                                                                                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accounts`    | who they are on each channel, such as `telegram:<user id>`; messages from unknown accounts are ignored and their id is logged                                                           |
| `reach`       | where Nestor writes to them when it does not say it aloud, such as `telegram:123456789`                                                                                                 |
| `may_message` | the people they may have Nestor write to; `"*"`, everyone, by default. They can always write to themselves                                                                              |
| `location`    | what others are told of where they are when out: `home`, only whether they are home (default); `place`, also the place the home names, such as a Home Assistant zone. Never coordinates |

Satellites have no account ([Speakers](/docs/agent/speakers/)).

## Languages and time

English and UTC by default. For a household that speaks French, and English now and then:

```yaml
persona:
  languages: [fr-FR, en-GB] # the most spoken first
  timezone: Europe/Paris # quiet hours, alerts, dates in memories
```

`languages` lists BCP 47 tags, one per language. The first is the household's language: the admin's
by default, its fixed texts, and the answers when nothing says otherwise.

- Transcription listens for these languages only, as far as its provider can
  ([Voice](/docs/voice/#choose-providers)).
- In writing, the assistant answers in the language it is written to.
- A spoken conversation starts in the first language. It moves to another of the list once someone
  says a whole turn in it, three words or more, and stays there: a few words heard as another language
  change nothing. The answers follow it, and so does [Home Assistant](/docs/home/#assist-first).

## Keys and secrets

| Written          | Reads                            |
| ---------------- | -------------------------------- |
| `${NAME}`        | `.env`, or the environment       |
| `${secret:name}` | the vault, encrypted in `state/` |

Store a secret from the admin, or:

```bash
nestor secrets set openrouter   # then, in nestor.yaml: api_key: ${secret:openrouter}
```

`NESTOR_SECRET_KEY`, in `.env`, opens the vault. Never change it, or the secrets become unreadable.

## The admin

| Key          | Default     | What it does                                                             |
| ------------ | ----------- | ------------------------------------------------------------------------ |
| `host`       | `127.0.0.1` | `0.0.0.0` opens it to the network at `http://<machine address>:8470`     |
| `port`       | `8470`      | its port                                                                 |
| `public_url` |             | its address behind a reverse proxy, such as `https://nestor.example.org` |

Invite someone from **Accounts**: you get a link to send. Each account has a role:

| Role   | May                                                                     |
| ------ | ----------------------------------------------------------------------- |
| owner  | everything, other owners included; there is always at least one         |
| admin  | run the household’s assistant, without touching the owners              |
| member | see and manage their own conversations, memories, tasks and connections |
| guest  | see what the assistant knows about them                                 |

## Applying a change

Nestor reads its configuration at start:

```bash
nestor check     # validates the file and builds every part, without starting them
nestor restart   # restarts the running instance
```

The admin's **Configuration** page edits the same file, keeps the previous version in
`state/config-history/`, stores typed keys in the vault, and says when to restart.
