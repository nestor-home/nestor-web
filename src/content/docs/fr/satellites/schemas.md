---

title: Schémas
description: Le schéma JSON de chaque message du protocole, et comment un SDK tient sa copie à jour.
---

Chaque message de [`nestor.satellite/1`](/fr/docs/satellites/protocol/) a un schéma JSON (draft
2020-12) à son `$id`, issu de la version du serveur que ce site épingle :

```text
https://nestorhome.dev/schemas/satellite/1/<message>.json
```

## Appairage

| Schéma                                                               | Corps de                                                             |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`pairing.request`](/schemas/satellite/1/pairing.request.json)       | `POST /satellites/pairings`                                          |
| [`pairing.ticket`](/schemas/satellite/1/pairing.ticket.json)         | sa réponse `201`                                                     |
| [`pairing.enrollment`](/schemas/satellite/1/pairing.enrollment.json) | `POST /satellites/pairings/{pairing_id}/enrollment`                  |
| [`pairing.state`](/schemas/satellite/1/pairing.state.json)           | `GET /satellites/pairings/{pairing_id}` et la réponse à l’enrôlement |
| [`pairing.error`](/schemas/satellite/1/pairing.error.json)           | tout refus                                                           |
| [`manifest`](/schemas/satellite/1/manifest.json)                     | le manifeste de l’appareil, dans une demande et dans `hello`         |

## Lien

Sur le WebSocket `/satellites/{device_id}/link` :

| Schéma                                                                                 | Envoyé par | Sens                                               |
| -------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------- |
| [`hello`](/schemas/satellite/1/hello.json)                                             | appareil   | son manifeste et son jeton, en premier sur le lien |
| [`welcome`](/schemas/satellite/1/welcome.json)                                         | cœur       | la pièce et les capacités autorisées               |
| [`intent.expression`](/schemas/satellite/1/intent.expression.json)                     | cœur       | montrer une émotion                                |
| [`intent.behavior`](/schemas/satellite/1/intent.behavior.json)                         | cœur       | une attitude : écoute, réflexion, parole…          |
| [`intent.beat`](/schemas/satellite/1/intent.beat.json)                                 | cœur       | un mot est joué : un léger accent de la parole     |
| [`intent.identify`](/schemas/satellite/1/intent.identify.json)                         | cœur       | se faire remarquer                                 |
| [`intent.text`](/schemas/satellite/1/intent.text.json)                                 | cœur       | les mots de l’assistant, à afficher                |
| [`intent.update`](/schemas/satellite/1/intent.update.json)                             | cœur       | installer cette version plus récente du logiciel   |
| [`input.text`](/schemas/satellite/1/input.text.json)                                   | appareil   | ce qu’une personne a tapé                          |
| [`ack`](/schemas/satellite/1/ack.json)                                                 | appareil   | une intention a été reçue                          |
| [`observation.speech.activity`](/schemas/satellite/1/observation.speech.activity.json) | appareil   | quelqu’un commence ou arrête de parler             |
| [`observation.person.detected`](/schemas/satellite/1/observation.person.detected.json) | appareil   | une personne est vue                               |
| [`update.status`](/schemas/satellite/1/update.status.json)                             | appareil   | où en est son logiciel                             |
| [`intent.media.open`](/schemas/satellite/1/intent.media.open.json)                     | cœur       | ouvrir une session média                           |
| [`intent.media.close`](/schemas/satellite/1/intent.media.close.json)                   | cœur       | terminer une session média                         |
| [`intent.media.snapshot`](/schemas/satellite/1/intent.media.snapshot.json)             | cœur       | prendre une image fixe                             |
| [`media.snapshot`](/schemas/satellite/1/media.snapshot.json)                           | appareil   | l’image, en JPEG et en base64                      |
| [`observation.wake`](/schemas/satellite/1/observation.wake.json)                       | appareil   | il s’est réveillé : son mot, la main ou l’écoute   |
| [`observation.wake.cancelled`](/schemas/satellite/1/observation.wake.cancelled.json)   | appareil   | la personne l’a coupé                              |
| [`intent.listen`](/schemas/satellite/1/intent.listen.json)                             | cœur       | écouter la réponse à ce qui vient d’être dit       |
| [`intent.sleep`](/schemas/satellite/1/intent.sleep.json)                               | cœur       | se rendormir                                       |
| [`intent.attention`](/schemas/satellite/1/intent.attention.json)                       | cœur       | un coup d’œil, ou toute la conversation            |
| [`intent.wake_word`](/schemas/satellite/1/intent.wake_word.json)                       | cœur       | guetter le nouveau mot de réveil du foyer          |
| [`observation.wake_word`](/schemas/satellite/1/observation.wake_word.json)             | appareil   | comment il guette le mot de réveil                 |
| [`intent.acknowledge`](/schemas/satellite/1/intent.acknowledge.json)                   | cœur       | un signal du tour : entendu, fait ou échoué        |
| [`intent.tool.call`](/schemas/satellite/1/intent.tool.call.json)                       | cœur       | lancer un de ses outils                            |
| [`observation.tool.result`](/schemas/satellite/1/observation.tool.result.json)         | appareil   | ce qu’a donné l’outil, ou pourquoi il a échoué     |

## Une copie dans un SDK

Chaque SDK vérifie ce qu’il envoie avec sa copie (`src/nestor_satellite/schemas/` en Python,
`schemas/` en TypeScript et Rust). Rafraîchissez-la depuis la version du serveur visée, puis corrigez
le code jusqu’à ce que les tests passent :

```bash
uvx --from nestor-home==<version> nestor satellites schemas --out schemas/
```
