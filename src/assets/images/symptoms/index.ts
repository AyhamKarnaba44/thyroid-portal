import chronicFatigue from "@/assets/images/symptoms/chronic-fatigue.jpg";
import coldIntolerance from "@/assets/images/symptoms/cold-intolerance.jpg";
import drySkinHairLoss from "@/assets/images/symptoms/dry-skin-hair-loss.jpg";
import excessiveSweating from "@/assets/images/symptoms/excessive-sweating.jpg";
import suddenWeightLoss from "@/assets/images/symptoms/sudden-weight-loss.jpg";
import unexplainedWeightGain from "@/assets/images/symptoms/unexplained-weight-gain.jpg";

/** Real photo per symptom slug. Falls back to generated cover art when a slug has no entry. */
export const symptomImages: Record<string, string> = {
  "chronic-fatigue": chronicFatigue,
  "cold-intolerance": coldIntolerance,
  "dry-skin-hair-loss": drySkinHairLoss,
  "excessive-sweating": excessiveSweating,
  "sudden-weight-loss": suddenWeightLoss,
  "unexplained-weight-gain": unexplainedWeightGain,
};
