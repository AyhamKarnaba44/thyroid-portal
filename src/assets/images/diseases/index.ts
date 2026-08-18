import goiter from "@/assets/images/diseases/goiter.jpg";
import graves from "@/assets/images/diseases/graves.jpg";
import hashimoto from "@/assets/images/diseases/hashimoto.jpg";
import hyperthyroidism from "@/assets/images/diseases/hyperthyroidism.jpg";
import hypothyroidism from "@/assets/images/diseases/hypothyroidism.jpg";
import nodules from "@/assets/images/diseases/nodules.jpg";

/** Real photo per disease slug. Falls back to generated cover art when a slug has no entry. */
export const diseaseImages: Record<string, string> = {
  goiter,
  graves,
  hashimoto,
  hyperthyroidism,
  hypothyroidism,
  nodules,
};
