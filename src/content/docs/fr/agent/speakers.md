---

title: Locuteurs
description: Comment Nestor sait qui parle à un satellite, reconnaît les voix enregistrées et fait confirmer les actions sensibles.
---

Un satellite appartient à une pièce, pas à une personne.

## Qui parle

| Source  | Quand                                    | Permet                                                                                                            |
| ------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| compte  | Telegram, l’admin : le canal authentifie | tout ce que la personne a le droit de faire                                                                       |
| voix    | un satellite, et la voix est enregistrée | des réponses personnelles, ses propres données lues à voix haute                                                  |
| prénom  | la personne dit qui elle est             | des réponses personnelles ; ses données lui sont envoyées par écrit                                               |
| inconnu | un satellite, aucune voix reconnue       | ce que tout le foyer peut faire : la maison, les minuteurs, les listes partagées, des messages signés de la pièce |

Pour une demande personnelle (« rappelle-moi »), l’agent demande qui parle. Un prénom dit vaut pour
les tours suivants dans la même voix, une autre voix redevient inconnue ; plusieurs personnes peuvent
chacune donner leur prénom. Un prénom dit trop brièvement pour donner une voix prend celle du tour
suivant. Un tour qui ne donne pas de voix (tapé, trop court) garde le dernier prénom dit, comme tout
tour sans modèle de locuteur.

## Reconnaissance vocale

La reconnaissance tourne sur le serveur, sans délai en plus. Installez `nestor-home[voice-id]` et
nommez un modèle de locuteur (téléchargé au premier démarrage) ; sans lui, qui parle à un satellite
reste inconnu.

```yaml
models:
  ears:
    type: speaker
    provider: sherpa-onnx
    model: 3dspeaker-campplus-zh-en

voices:
  embedder: ears
```

| `model`                                 | faux rejets, de près | faux rejets, au loin | attribués à un autre, au loin | autres voix écartées, au loin | par tour | taille |
| --------------------------------------- | -------------------- | -------------------- | ----------------------------- | ----------------------------- | -------- | ------ |
| `3dspeaker-campplus-zh-en` (par défaut) | 3,9 %                | 32 %                 | 4 %                           | 29 %                          | 62 ms    | 28 Mo  |
| `titanet-small`                         | 4,8 %                | 55 %                 | 21 %                          | 14 %                          | 47 ms    | 40 Mo  |
| `3dspeaker-eres2net`                    | 4,1 %                | 48 %                 | 20 %                          | 13 %                          | 165 ms   | 26 Mo  |

Un satellite entend souvent les gens depuis l’autre bout de la pièce, télé allumée. Les colonnes
« au loin » sont de la lecture jouée dans une pièce simulée, avec réverbération, une autre voix et du
bruit. Une voix que le modèle rate reste inconnue et coûte une question ; une voix attribuée à
quelqu’un d’autre est plus grave, d’où CAM++ par défaut. Par tour, sur un thread CPU.
`voices.threshold` remplace le seuil du modèle. « Autres voix
écartées » est ce qu’ignore un satellite qui suit une personne ([Suivre une
voix](/fr/docs/voice/#suivre-une-voix)) : chaque modèle est réglé pour qu’une seconde de la personne
suivie soit prise pour quelqu’un d’autre une fois sur vingt.

## Enregistrer une voix

Une personne enregistre sa voix dans l’administration, connectée à son compte : sa page,
**Enregistrer ma voix**, puis cinq phrases lues au micro du navigateur, d’un ordinateur ou d’un
téléphone. Exige https ou localhost. Un propriétaire l’enregistre pour quelqu’un sans compte. Jamais
sur un satellite : demandé à voix haute, Nestor dit où le faire.

Nestor garde une empreinte vocale, jamais l’audio, hors du journal : la supprimer est définitif.

Avec **Apprendre au fil du temps**, les tours nettement reconnus enrichissent l’empreinte (jusqu’à
50 échantillons, 20 par pièce), jamais un tour dont on n’a que le prénom ; corriger la personne
défait un mauvais tour. C’est désactivé par défaut : avec un micro lointain dans une pièce bruyante,
les tours appris font entrer d’autres voix plus souvent qu’ils n’aident. Activez-le à
l’enregistrement ou plus tard sur la page de la personne, qui propose aussi
**Oublier ce qui a été appris** et **Oublier ma voix**.

## Actions sensibles

Une voix ou un prénom ne prouvent jamais qui parle, et un satellite répond de sa pièce, jamais d’une
personne. C’est donc l’endroit où une action est demandée qui décide de ce qu’elle demande :

| Demandée                                                               | `sensitive`                                                                                                         | `restricted`                              |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| sur un satellite                                                       | faite tout de suite, quelle que soit la personne                                                                    | refusée : à demander depuis son compte    |
| sur un satellite, après une réponse, sans le mot de réveil             | la personne confirme sur son compte ; faite tout de suite si le filtre d’écoute dit qu’elle était adressée à Nestor | refusée                                   |
| sur un satellite, sur les données de quelqu’un (ses mails, son agenda) | la personne confirme sur son compte                                                                                 | refusée                                   |
| depuis son propre compte (une messagerie, le chat de l’admin)          | la personne confirme dans la conversation                                                                           | la personne confirme dans la conversation |
| par une alerte                                                         | la personne confirme par écrit                                                                                      | la personne confirme par écrit            |

Une fois que le satellite a répondu, la conversation reste ouverte : ce qu’il entend ensuite peut être
une discussion entre personnes, il n’en répond donc que si le
[filtre d’écoute](/fr/docs/voice/#le-filtre-découte) dit nettement que c’était adressé à Nestor.

Pour confirmer, la personne répond sur son compte, par écrit ou sous **En cours** dans
l’administration. Demandée dans une conversation sur son compte, Nestor pose la question sur place, et
seul son message suivant peut la confirmer, jamais le modèle seul. L’action s’exécute alors là où elle
a été demandée ; sans réponse en cinq minutes, rien ne se passe.

Par défaut, serrures, alarme, garages, portails et portes sont sensibles ; lumières, chauffage,
messages et alertes non. Rien n’est réservé (`restricted`) tant que vous ne le listez pas sous `never_from_satellites`,
pour [Home Assistant](/fr/docs/home/#actions-sensibles), un
[serveur MCP](/fr/docs/tools/#un-serveur-dans-la-configuration) ou un
[exécutant](/fr/docs/executors/#réglages-communs).
