# Rapport d'indexation MongoDB (J1-07)

Protocole avant/après avec `explain("executionStats")` sur `measures` (requête sur `ruche_id: "RU-0142"`, tri `date: -1`, limite `20`).

| Requête | Stage | `totalDocsExamined` | `nReturned` | `executionTimeMillis` |
|---|---|---|---|---|
| **Avant index** | `COLLSCAN` | *(à compléter)* | `20` | *(à compléter)* |
| **Après index** (`{ ruche_id: 1, date: -1 }`) | `IXSCAN` | *(à compléter)* | `20` | *(à compléter)* |

## Interprétation
L'index composé `{ ruche_id: 1, date: -1 }` filtre directement sur la ruche et retourne les documents déjà triés par date décroissante, supprimant le parcours complet (`COLLSCAN`) et le tri en mémoire.

## Autres index créés
- Géospatial : `db.hives.createIndex({ position: "2dsphere" })` (recherche `$near`)
- Texte : `db.inspections.createIndex({ "observations.texte": "text" })` (recherche `$text` sur `"frelon"`)
