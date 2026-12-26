export const comparisons = {
  clarity: {
    FL: "Flawless. No inclusions or blemishes are visible to a skilled grader at 10x magnification.",
    IF: "Internally flawless. A grader can see surface blemishes but no internal inclusions at 10x.",
    VVS1: "Minute inclusions are extremely difficult to locate at 10x.",
    VVS2: "Minute inclusions are very difficult to see at 10x.",
    VS1: "Minor inclusions are difficult to spot at 10x.",
    VS2: "Minor inclusions are easier to locate at 10x. Check their position under the table.",
    SI1: "Inclusions are noticeable at 10x. Look at the stone without magnification as well.",
  },
  carat: Object.fromEntries(Array.from({ length: 10 }, (_, index) => {
    const weight = (index + 1) / 2;
    return [weight.toFixed(1), weight * 200 + " milligrams. A round brilliant of this weight might measure about " + (6.5 * Math.cbrt(weight)).toFixed(1) + " mm across. Actual diameter varies with cut proportions."];
  })),
  color: {
    J: "Near colorless. Warmth may be easier to notice from the side or beside a white setting.",
    I: "Near colorless. Compare the stone face up against its intended metal.",
    H: "Near colorless. A faint tint can be visible beside a higher grade.",
    G: "The highest near-colorless grade. Compare with F in the same lighting.",
    F: "Colorless. Subtle differences from E are difficult to see in a mounted stone.",
    E: "Colorless. A grader uses controlled lighting and comparison stones to distinguish E from D.",
    D: "The highest colorless grade on the D to Z scale.",
  },
  cut: {
    Good: "Some areas may look darker as the stone tilts. Look for even brightness across the face.",
    "Very Good": "Strong light return with small differences in the balance of bright and dark facets.",
    Excellent: "The highest GIA round brilliant cut grade. Compare individual stones to find the contrast pattern you prefer.",
  },
  symmetry: {
    Good: "Facet alignment differences can be easier to locate under magnification. Start at the center and follow the facet edges outward.",
    "Very Good": "Minor deviations can occur at the points where neighboring facets meet.",
    Excellent: "Facet placement is highly precise. This finish grade alone does not predict the overall cut grade.",
  },
};

export type Comparison = keyof typeof comparisons;

export interface Lesson {
  title: string;
  text: string;
  comparison?: Comparison;
  image?: string | null;
}

export const lessons: Record<string, Lesson[]> = {
  "4cs": [
    { title: "Diamond Clarity", comparison: "clarity", text: "Clarity describes internal inclusions and surface blemishes. A small dark inclusion beneath the table can be more noticeable than a pale one near the edge. Compare the grading report with a face-up view of the actual stone." },
    { title: "Carat Weight", comparison: "carat", text: "Carat measures mass. Two stones of equal weight can have different widths if one carries more weight below the girdle. Compare the millimeter measurements on each report." },
    { title: "Diamond Color", comparison: "color", text: "The D to Z scale describes the amount of color in white diamonds. Compare loose stones against a neutral background, then look at them in the metal you plan to wear." },
    { title: "Diamond Cut", comparison: "cut", text: "Proportions, polish and symmetry influence how a diamond handles light. The GIA overall cut scale applies to standard round brilliants in the D to Z range. For fancy shapes, compare videos in similar lighting." },
  ],
  shapes: [
    { title: "Round Cut Diamonds", comparison: "cut", text: "A round brilliant has a circular outline and a radial pattern of triangular and kite-shaped facets. Watch the center as the stone turns. Bright flashes should move across the face." },
    { title: "Princess Cut Diamonds", text: "Straight sides and four pointed corners give the princess its square profile. Look for matching side lengths and a setting that shields each corner." },
    { title: "Cushion Cut Diamonds", text: "Rounded corners soften a square outline. Some cushions have broad flashes, while others have a finer pattern of small reflections. A video helps you distinguish the two." },
    { title: "Elongated Cushion Cut Diamonds", text: "Divide length by width to compare proportions. A 9 by 7 mm cushion has a ratio of about 1.29. Look at the curve of the sides as well as the ratio." },
    { title: "Radiant Cut Diamonds", text: "Clipped corners frame a brilliant facet pattern. Tilt the stone to check whether a dark band across the middle stays fixed or turns into bright flashes." },
    { title: "Emerald Cut Diamonds", text: "Long step facets create broad bands of light. Check the large central table for visible inclusions and compare the evenness of the steps on opposite sides." },
    { title: "Oval Cut Diamonds", text: "An oval combines a curved outline with an elongated profile. Compare the shoulders at each end and watch the shadow across the middle as the stone moves." },
    { title: "Marquise Cut Diamonds", text: "Two pointed ends give this shape its length. Check that the tips line up through the center and that the two curved sides mirror each other." },
    { title: "Pear Cut Diamonds", text: "A pear joins a rounded end to a single point. Check the symmetry of the shoulders and try the point facing both toward and away from the fingertip." },
    { title: "Asscher Cut Diamonds", text: "A square step cut with cropped corners draws the eye toward the center. Look for concentric steps that brighten and darken evenly as you tilt the stone." },
  ],
  "diamonds-types": [
    { title: "Lab-Created Diamonds", text: "Natural diamonds form underground. Lab-grown diamonds are crystalline carbon produced by high pressure and high temperature or by chemical vapor deposition. A laboratory report identifies origin. Moissanite and cubic zirconia are separate materials." },
    { title: "Pear Cut Diamonds", text: "Both natural and lab-grown diamonds can be cut into pears. Shape describes the outline, while origin describes how the crystal formed. When comparing two pears, match their dimensions and inspect the tip for protection." },
  ],
  anatomy: [
    { title: "Diamond Anatomy", text: "The table is the large flat facet at the top. The crown slopes down to the girdle, the edge where a setting often grips the stone. Below it, the pavilion narrows to a point or a tiny facet called the culet." },
    { title: "Reading the proportions", image: null, text: "The table percentage compares table width with the stone diameter on a round diamond. Total depth includes the crown, girdle and pavilion. Compare both figures alongside the crown and pavilion angles." },
  ],
  sparkle: [
    { title: "Diamond Sparkle", image: "anatomy-0", text: "Brilliance is reflected white light. Fire is the separation of light into flashes of color. Scintillation describes the flashes and changing contrast you see as the stone, viewer or light moves." },
    { title: "Compare lighting", image: null, text: "Look at the stone by a window to compare overall brightness. Then move under a small overhead light and slowly rotate the ring to see individual flashes of color." },
  ],
  symmetry: [
    { title: "Diamond Symmetry", comparison: "symmetry", text: "Check whether the table sits centrally, the outline is even and corresponding facets meet cleanly. Symmetry describes the precision of these relationships. Polish describes the finish of each facet surface." },
  ],
  "ring-styles": [
    { title: "Solitaire Rings", text: "A single center stone sets the silhouette. Compare narrow and wide bands with the same stone, then check the basket height to see whether a wedding band can sit flush." },
    { title: "Pav\u00e9 Style Rings", text: "Rows of small stones follow the band. Compare how far the stones extend around the finger. A plain section under the finger gives a jeweler more room for future sizing." },
    { title: "Side Stone Rings", text: "Smaller diamonds draw the eye along the shoulders. Tapered baguettes create long reflections, while round accent stones add smaller flashes." },
    { title: "Three Stone Rings", text: "Two distinct side stones flank the center. Compare their combined width with your finger and check that the outer stones sit comfortably between neighboring fingers." },
    { title: "Halo Rings", text: "Small stones surround the center in the face-up view. A narrow border follows the outline closely, while a contrasting halo can give the ring a different silhouette." },
    { title: "Hidden Halo Rings", text: "The accent stones sit beneath the center stone. Look from the side to see the detail and check how much clearance remains for a wedding band." },
    { title: "Vintage Rings", text: "Milgrain edges, engraved shoulders and open metalwork are common vintage-inspired details. Ask which details are hand finished and where the band can be resized." },
  ],
  "setting-types": [
    { title: "Bezel Settings", text: "A full bezel surrounds the edge of the stone in metal. A partial bezel leaves some of the edge visible. Compare how the rim frames the outline and how easily you can reach the underside for cleaning." },
    { title: "Prong Settings", text: "Prongs grip the stone at separate points. Four prongs reveal more of the outline, while six can emphasize a round shape. V-shaped prongs can protect the tips of pear and marquise diamonds." },
  ],
  metals: [
    { title: "White Gold", text: "White gold blends gold with lighter metals. A rhodium finish gives many rings a bright white appearance and may need renewal as it wears." },
    { title: "Yellow Gold", text: "14K gold contains 14 parts gold out of 24. An 18K alloy contains 18 parts and often looks richer in color. Compare both samples in daylight." },
    { title: "Rose Gold", text: "Copper gives rose gold its warm tone. The balance of copper, gold and other metals changes the hue. Compare a matching wedding band before choosing the final shade." },
    { title: "Platinum", text: "Platinum is naturally white and denser than gold alloys. Try the same band in both metals to compare weight. With everyday wear, platinum develops a soft surface sheen." },
  ],
};
