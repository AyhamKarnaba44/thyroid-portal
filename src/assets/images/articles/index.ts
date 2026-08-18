import hyperthyroidismSymptoms from "@/assets/images/articles/hyperthyroidism-symptoms-causes-treatment.jpg";
import thyroidNodules from "@/assets/images/articles/thyroid-nodules-when-to-worry.jpg";
import howToReadTests from "@/assets/images/articles/how-to-read-thyroid-tests.jpg";
import levothyroxine from "@/assets/images/articles/levothyroxine-correct-usage.jpg";
import bestFoods from "@/assets/images/articles/best-foods-thyroid-health.jpg";
import thyroidPregnancy from "@/assets/images/articles/thyroid-and-pregnancy.jpg";

/** Real photo per article slug. Falls back to generated cover art when a slug has no entry. */
export const articleImages: Record<string, string> = {
  "hyperthyroidism-symptoms-causes-treatment": hyperthyroidismSymptoms,
  "thyroid-nodules-when-to-worry": thyroidNodules,
  "how-to-read-thyroid-tests": howToReadTests,
  "levothyroxine-correct-usage": levothyroxine,
  "best-foods-thyroid-health": bestFoods,
  "thyroid-and-pregnancy": thyroidPregnancy,
};
