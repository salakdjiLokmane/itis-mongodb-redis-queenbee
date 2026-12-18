
const dbName = db;

// 1. COMPARAISON : inspections réalisées depuis le 1er décembre 2026
print("\n--- 1. Inspections récentes ---");
dbName.inspections.find({
  date: { $gte: ISODate("2026-12-01T00:00:00Z") }
}).forEach(printjson);


// 2. $in : inspections avec un état parmi les valeurs indiquées
print("\n--- 2. Inspections selon leur état ---");
dbName.inspections.find({
  etat: { $in: ["bon", "moyen"] }
}).forEach(printjson);


// 3. $elemMatch : inspections avec une observation de type note
print("\n--- 3. Observations de type note ---");
dbName.inspections.find({
  observations: {
    $elemMatch: {
      type: "note",
      texte: { $exists: true }
    }
  }
}).forEach(printjson);


// 4. PROJECTION + TRI + LIMITE : afficher les 5 dernières inspections
print("\n--- 4. Les 5 dernières inspections ---");
dbName.inspections.find(
  {},
  { _id: 0, ruche_id: 1, date: 1, etat: 1 }
).sort({ date: -1 }).limit(5).forEach(printjson);


// 5. NULL et $exists : rechercher un champ facultatif commentaire
print("\n--- 5A. Commentaire nul ou absent ---");
dbName.inspections.find({
  commentaire: null
}).forEach(printjson);

print("\n--- 5B. Commentaire présent ---");
dbName.inspections.find({
  commentaire: { $exists: true }
}).forEach(printjson);
