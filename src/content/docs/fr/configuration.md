---

title: Configuration
description: La carte de nestor.yaml, les fichiers posés à côté, et comment un changement prend effet.
---

Nestor se règle dans un seul fichier, `nestor.yaml`, écrit par `nestor init`.

## Les fichiers

| Fichier       | Contient                                                                      | Écrit par                                |
| ------------- | ----------------------------------------------------------------------------- | ---------------------------------------- |
| `nestor.yaml` | qui vit ici, quels modèles, quels canaux                                      | `nestor init`, vous, ou l’administration |
| `.env`        | les clés que la configuration appelle par `${NOM}`, lisible par vous seul     | `nestor init`, puis vous                 |
| `state/`      | la base : journal, souvenirs, comptes, appareils appairés, coffre des secrets | Nestor (son `data_dir`)                  |

Nestor lit le dossier courant, ou `nestor -c <fichier>`. L’environnement l’emporte sur `.env`.
Sauvegardez `state/` et `.env` ensemble : l’un garde les secrets, l’autre leur clé.

## Les sections

Seules `persona`, `household`, `models` et `channels` sont obligatoires.

| Section      | Règle                                                                                     | Page                                                        |
| ------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `persona`    | le nom et le caractère de l’assistant, les langues et le fuseau du foyer                  | [Langues et heure](#langues-et-heure)                       |
| `household`  | les personnes, et comment chaque canal les reconnaît                                      | [Le foyer](#le-foyer)                                       |
| `models`     | tous les modèles, sous des noms que vous choisissez                                       | [Modèles](/fr/docs/models/)                                 |
| `agent`      | quel modèle tient chaque rôle                                                             | [Rôles](/fr/docs/models/#rôles)                             |
| `memory`     | ce que chaque tour retrouve, la recherche par le sens                                     | [Mémoire](/fr/docs/agent/memory/)                           |
| `channels`   | la discussion de l’admin, les messageries, les satellites                                 | [Canaux](/fr/docs/channels/), [Voix](/fr/docs/voice/)       |
| `home`       | Home Assistant : qui est là, dans quelle pièce, ses actions                               | [Maison](/fr/docs/home/)                                    |
| `tools`      | recherche web, météo, cartes, serveurs MCP                                                | [Outils](/fr/docs/tools/)                                   |
| `executors`  | des agents qui prennent les tâches longues                                                | [Exécutants](/fr/docs/executors/)                           |
| `initiative` | les heures calmes, et où parler quand il sait seulement que quelqu’un est là              | [Initiative](/fr/docs/agent/initiative/)                    |
| `voices`     | le modèle de locuteur qui reconnaît qui parle à un satellite                              | [Locuteurs](/fr/docs/agent/speakers/)                       |
| `alerts`     | le modèle qui trie ce qui arrive pour les alertes                                         | [Initiative](/fr/docs/agent/initiative/#alertes)            |
| `connectors` | les services auxquels l’admin relie des comptes ; tous ceux installés par défaut          | [Comptes](/fr/docs/accounts/)                               |
| `inbound`    | les flux d’actualité, pages web et webhooks qui font sonner les alertes                   | [Outils](/fr/docs/tools/)                                   |
| `admin`      | l’adresse et le port de l’administration ; sans elle, pas d’administration                | [Administration](#administration)                           |
| `updates`    | si l’administration signale une version plus récente                                      | [Mises à jour](/fr/docs/updates/)                           |
| `prices`     | d’où vient le prix d’un appel quand le fournisseur ne le dit pas                          | [Coûts](/fr/docs/costs/)                                    |
| `ice`        | les serveurs STUN et TURN par lesquels la voix, les caméras et les appels joignent Nestor | [Joindre Nestor en direct](/fr/docs/satellites/reach-live/) |

## Le foyer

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

| Clé           | Rôle                                                                                                                                                                                                                                    |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accounts`    | qui elle est sur chaque canal, par exemple `telegram:<identifiant>` ; un compte inconnu est ignoré et son identifiant journalisé                                                                                                        |
| `reach`       | où Nestor lui écrit quand il ne le dit pas à voix haute, par exemple `telegram:123456789`                                                                                                                                               |
| `may_message` | les personnes à qui elle peut faire écrire Nestor ; `"*"`, tout le monde, par défaut. Elle peut toujours s’écrire à elle-même                                                                                                           |
| `location`    | ce qui est dit aux autres de l’endroit où elle est quand elle est dehors : `home`, seulement si elle est à la maison (par défaut) ; `place`, aussi le lieu que nomme la maison, comme une zone de Home Assistant. Jamais de coordonnées |

Les satellites n’ont pas de compte ([Locuteurs](/fr/docs/agent/speakers/)).

## Langues et heure

Anglais et UTC par défaut. Pour un foyer qui parle français, et anglais de temps en temps :

```yaml
persona:
  languages: [fr-FR, en-GB] # la plus parlée d'abord
  timezone: Europe/Paris # heures calmes, alertes, dates des souvenirs
```

`languages` liste des étiquettes BCP 47, une par langue. La première est la langue du foyer : celle de
l’administration par défaut, de ses textes fixes, et des réponses quand rien ne dit le contraire.

- La transcription écoute ces langues seulement, autant que son fournisseur le permet
  ([Voix](/fr/docs/voice/#choisir-les-fournisseurs)).
- À l’écrit, l’assistant répond dans la langue qu’on lui écrit.
- Une conversation parlée commence dans la première langue. Elle passe à une autre de la liste dès que
  quelqu’un y dit un tour entier, trois mots ou plus, et y reste : quelques mots entendus dans une autre
  langue n’y changent rien. Les réponses la suivent, et [Home Assistant](/fr/docs/home/#assist-dabord)
  aussi.

## Clés et secrets

| Écrit           | Lit                              |
| --------------- | -------------------------------- |
| `${NOM}`        | `.env`, ou l’environnement       |
| `${secret:nom}` | le coffre, chiffré dans `state/` |

Rangez un secret depuis l’administration, ou :

```bash
nestor secrets set openrouter   # puis, dans nestor.yaml : api_key: ${secret:openrouter}
```

`NESTOR_SECRET_KEY`, dans `.env`, ouvre le coffre. Ne le changez jamais, sinon les secrets
deviennent illisibles.

## Administration

| Clé          | Défaut      | Rôle                                                                            |
| ------------ | ----------- | ------------------------------------------------------------------------------- |
| `host`       | `127.0.0.1` | `0.0.0.0` l’ouvre au réseau à `http://<adresse de la machine>:8470`             |
| `port`       | `8470`      | son port                                                                        |
| `public_url` |             | son adresse derrière un proxy inverse, par exemple `https://nestor.example.org` |

Invitez quelqu’un depuis **Comptes** : vous recevez un lien à lui envoyer. Chaque compte a un rôle :

| Rôle           | Peut                                                                          |
| -------------- | ----------------------------------------------------------------------------- |
| propriétaire   | tout, y compris sur les autres propriétaires ; il y en a toujours au moins un |
| administrateur | faire tourner l’assistant du foyer, sans toucher aux propriétaires            |
| membre         | voir et gérer ses conversations, ses souvenirs, ses tâches et ses connexions  |
| invité         | voir ce que l’assistant sait de lui                                           |

## Appliquer un changement

Nestor lit sa configuration au démarrage :

```bash
nestor check     # valide le fichier et construit chaque partie, sans la démarrer
nestor restart   # redémarre l'instance en marche
```

La page **Configuration** de l’administration modifie le même fichier, garde la version précédente
dans `state/config-history/`, range les clés tapées dans le coffre et dit quand redémarrer.
