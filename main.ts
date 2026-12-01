// One Pack, One Seriously Upgraded Bowl — entry for make.fun
// Writes the complete recipe text to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `SMOKY MISO-BUTTER NOODLES — one pack (80 g) chicken instant noodles.
Broth boost: the pack's seasoning sachet, 1 tsp white miso, 1 tsp butter, 1/2 tsp smoked paprika, 1 tsp chilli crisp, 1 tsp lime juice.
Protein: 1 egg, soft-boiled 6 min; 2 rashers bacon, fried crisp.
Vegetables: 1 spring onion, sliced; 1 handful spinach.
Toppings: 1 tsp toasted sesame seeds, extra chilli crisp.
1. Boil 400 ml water; cook noodles 2 min on high, drain, keep 3 tbsp of the water.
2. Medium heat: melt butter, fry bacon 2 min till crisp; stir in miso, paprika and chilli crisp 30 sec.
3. Add noodles and the water; toss 1 min till glossy. Off heat, stir in lime juice and spinach till wilted.
4. Top with halved egg, spring onion, sesame.
Variations: swap bacon for 60 g mushrooms + 1 tsp soy sauce; or add 1 tbsp peanut butter for creaminess.
Tips: the reserved water makes the sauce cling, not pool. Never cook past 2 min — soggy noodles. Add lime last, off the heat, so its brightness stays fresh.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
