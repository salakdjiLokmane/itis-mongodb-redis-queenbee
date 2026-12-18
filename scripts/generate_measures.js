const NB_RUCHES = 400;
const MESURES_PAR_JOUR = 96;
const NB_JOURS = 3;
const BATCH_SIZE = 5000;

const startDate = new Date("2026-12-13T00:00:00Z");
let batch = [];
let totalInserted = 0;

for (let r = 1; r <= NB_RUCHES; r++) {
  const rucheId = `RU-${String(r).padStart(4, "0")}`;
  const baseTemp = 33 + (r % 4);
  const baseHum = 50 + (r % 15);
  const basePoids = 25 + (r % 20);

  for (let j = 0; j < NB_JOURS; j++) {
    for (let m = 0; m < MESURES_PAR_JOUR; m++) {
      const date = new Date(startDate.getTime() + (j * 24 * 60 + m * 15) * 60 * 1000);
      batch.push({
        ruche_id: rucheId,
        date: date,
        temperature: Number((baseTemp + (Math.random() * 2 - 1)).toFixed(1)),
        humidite: Math.round(baseHum + (Math.random() * 6 - 3)),
        poids_kg: Number((basePoids + (Math.random() * 1 - 0.5)).toFixed(1))
      });

      if (batch.length >= BATCH_SIZE) {
        db.measures.insertMany(batch, { ordered: false });
        totalInserted += batch.length;
        batch = [];
      }
    }
  }
}

if (batch.length > 0) {
  db.measures.insertMany(batch, { ordered: false });
  totalInserted += batch.length;
}

print(`Terminé : ${totalInserted} mesures insérées.`);
print(`Total actuel dans measures : ${db.measures.countDocuments()}`);
