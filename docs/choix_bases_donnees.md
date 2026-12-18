
# J1-04 - Choix des bases de données

| Données | Base choisie | Justification |
|---|---|---|
| Utilisateurs | PostgreSQL | Données structurées et relations entre utilisateurs. |
| Ruches | PostgreSQL | Informations structurées liées aux sites. |
| Sites | PostgreSQL | Données géographiques et relations avec les ruches. |
| Mesures des capteurs | MongoDB | Grand volume de mesures et données flexibles. |
| Inspections | MongoDB | Observations imbriquées et structure variable. |
| Récoltes | PostgreSQL | Données métier structurées et liées aux ruches. |
| Alertes | Redis | Accès rapide aux alertes temporaires et en temps réel. |

## Conclusion

PostgreSQL est adapté aux données structurées et relationnelles.
MongoDB convient aux données volumineuses et flexibles.
Redis est utilisé pour les données temporaires nécessitant un accès rapide.
