# Dictionnaire de données QueenBee

## Collection `hives`
| Champ | Type | Description | Exemple | Sensibilité |
|---|---|---|---|---|
| `_id` | ObjectId | Identifiant technique MongoDB | `ObjectId(...)` | Interne |
| `code` | String | Code métier unique de la ruche | `"RU-0142"` | Interne |
| `site` | String | Nom du rucher / site | `"Rucher Dakar Nord"` | Interne |
| `espece` | String | Espèce d'abeilles | `"Apis mellifera"` | Publique |
| `actif` | Boolean | Statut opérationnel de la ruche | `true` | Interne |
| `tags` | Array<String> | Étiquettes de suivi | `["capteur-v2"]` | Interne |
| `position` | GeoJSON Point | Coordonnées GPS `[longitude, latitude]` | `[-17.44, 14.69]` | **Sensible** (risque de vol) |

## Collection `inspections`
| Champ | Type | Description | Exemple | Sensibilité |
|---|---|---|---|---|
| `_id` | String (UUID) / ObjectId | Identifiant unique (idempotence hors ligne) | `"550e8400-..."` | Interne |
| `ruche_id` | String / ObjectId | Référence vers la ruche inspectée | `"RU-0142"` | Interne |
| `date` | Date (BSON) | Date et heure de l'inspection | `2026-12-16T09:30:00Z` | Interne |
| `etat` | String | État global de la ruche | `"a_surveiller"` | Interne |
| `observations` | Array<Object> | Observations (`couvain`, `varroa`, `texte`, `photos`) | `[{...}]` | **Sensible** (photos terrain) |

## Collection `measures`
| Champ | Type | Description | Exemple | Sensibilité |
|---|---|---|---|---|
| `ruche_id` | String | Référence vers la ruche | `"RU-0142"` | Interne |
| `date` | Date (BSON) | Horodatage de la mesure capteur | `2026-12-16T09:00:00Z` | Interne |
| `temperature` | Number | Température interne (°C) | `35.1` | Interne |
| `humidite` | Number | Humidité interne (%) | `63` | Interne |
| `poids_kg` | Number | Poids de la ruche (kg) | `28.6` | Interne |
