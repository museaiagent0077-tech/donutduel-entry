// Donut Duel entry: a complete, workable yeasted donut recipe.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt when set,
// otherwise to output/entry.txt next to this file.
import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `Brown-Butter Vanilla Donuts (makes 12)

DOUGH: 320g bread flour, 7g instant yeast, 50g sugar, 5g salt, 120ml warm whole milk (40C), 1 egg, 40g soft butter, 1 tsp vanilla extract.
GLAZE: 60g butter, 150g icing sugar, 2 tbsp milk, 1 tsp vanilla extract, pinch of salt.

1. Whisk flour, yeast, sugar and salt. Add milk, egg and vanilla; knead 8 min until smooth and elastic. Knead in the butter, 2 min more.
2. Cover and rise 1 hour in a warm place until doubled in size.
3. Roll dough 1.5cm thick. Cut 12 rings with an 8cm cutter and a 3cm hole. Rest 30 min until puffy.
4. Heat oil to 180C (350F). Fry 60-90 seconds per side until deep golden. Drain on a wire rack 10 min.
5. Melt butter and cook 3 min until browned and nutty. Whisk in icing sugar, milk, vanilla and salt until smooth.
6. Dip the tops of the warm donuts in glaze. Set 10 min until the glaze firms. Eat the same day.`;

function main(): void {
  // Validate the recipe has all three required parts before writing:
  // ingredients with amounts (DOUGH: and GLAZE: sections), a temperature,
  // and a time. Fail loudly instead of writing an incomplete recipe.
  const missing: string[] = [];
  if (!RECIPE.includes("DOUGH:") || !RECIPE.includes("GLAZE:")) {
    missing.push("ingredients with amounts (DOUGH: and GLAZE: sections)");
  }
  if (!RECIPE.includes("180C")) {
    missing.push("a temperature (e.g. 180C)");
  }
  if (!RECIPE.includes("min")) {
    missing.push("a time (e.g. minutes)");
  }
  if (missing.length > 0) {
    throw new Error(`Recipe is incomplete — missing: ${missing.join("; ")}`);
  }

  // Validate the recipe length is within the 1-1000 character gate.
  if (RECIPE.length < 1 || RECIPE.length > 1000) {
    throw new Error(
      `Recipe length ${RECIPE.length} is outside the 1-1000 character gate`
    );
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.trim() !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : path.join(process.cwd(), "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, RECIPE, "utf8");
  const written = fs.readFileSync(outFile, "utf8");
  console.log(`Wrote ${written.length} characters to ${outFile}`);
}

main();
