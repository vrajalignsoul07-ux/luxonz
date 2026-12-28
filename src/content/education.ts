export const comparisons = {
  clarity: {
    FL: "Flawless. No inclusions or blemishes are visible to a skilled grader at 10x magnification.",
    IF: "Internally flawless. A grader can see surface blemishes but no internal inclusions at 10x.",
    VVS1: "Minute inclusions are extremely difficult to locate at 10x.",
    VVS2: "Minute inclusions are very difficult to see at 10x.",
    VS1: "Minor inclusions are difficult to spot at 10x.",
    VS2: "Minor inclusions are easier to locate at 10x. Check their position under the table.",
    SI1: "Inclusions are noticeable at 10x. Look at the stone without magnification as well.",
    SI2: "Inclusions are easy to find at 10x. Check whether they affect transparency or are visible face up.",
    I1: "Obvious inclusions at 10x may affect transparency or brilliance. Ask about durability before choosing a setting.",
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
  sections: { heading: string; body: string }[];
}

export const lessons: Record<string, Lesson[]> = {
  "4cs": [
    {
      title: "Diamond Clarity", comparison: "clarity", text: "Clarity describes internal inclusions and surface blemishes. A small dark inclusion beneath the table can be more noticeable than a pale one near the edge. Compare the grading report with a face-up view of the actual stone.",
      sections: [
        { heading: "Inclusions and surface marks", body: "A crystal trapped inside a diamond is an inclusion. A fine scratch on the outside is a blemish. Graders examine a stone at 10× magnification and consider the number, size, location, nature and visibility of these features." },
        { heading: "Reading a clarity report", body: "Find the largest symbol on the plotting diagram and read its key. Look at the corresponding area in a video, then check the stone at normal viewing distance. A diagram records location, and a photograph shows how strongly a feature stands out." },
        { heading: "Where to spend your budget", body: "Compare two stones of similar size and cut, one grade apart. If both look clean to your eye, the lower grade may leave room for a larger stone or a more detailed setting. Ask a jeweller to check any surface-reaching inclusion near a corner before setting." },
      ],
    },
    {
      title: "Carat Weight", comparison: "carat", text: "Carat measures mass. Two stones of equal weight can have different widths if one carries more weight below the girdle. Compare the millimeter measurements on each report.",
      sections: [
        { heading: "Weight and visible size", body: "One metric carat weighs 200 milligrams and contains 100 points. A 75-point diamond weighs 0.75 ct. Doubling the weight of a similarly proportioned stone increases its diameter by about a quarter because the extra material also adds depth." },
        { heading: "How to compare stones", body: "Read the measurements in millimetres. A 9 × 6 mm oval and an 8 × 6 mm oval have the same width, yet the first covers more of the finger lengthwise. Trace both outlines on paper to compare them at actual size." },
        { heading: "Centre weight and total weight", body: "A ring with a 1 ct centre and two 0.25 ct side stones has a total diamond weight of 1.50 ct. When comparing different gemstones, check the measurements too. Differences in density mean that equal weights can have different dimensions." },
      ],
    },
    {
      title: "Diamond Color", comparison: "color", text: "The D to Z scale describes the amount of color in white diamonds. Compare loose stones against a neutral background, then look at them in the metal you plan to wear.",
      sections: [
        { heading: "Reading the colour scale", body: "D, E and F form the colourless range. G through J are near colourless. K through M show faint colour, N through R very light colour and S through Z light colour. Fancy coloured diamonds use a separate system that considers hue and intensity." },
        { heading: "Compare in the intended setting", body: "Place two loose stones on a neutral surface under the same light. Compare them face up, then from the side. A warm band can reflect colour into the stone. Ask to see white prongs on a yellow band if you prefer a cooler centre." },
      ],
    },
    {
      title: "Diamond Cut", comparison: "cut", text: "Proportions, polish and symmetry influence how a diamond handles light. The GIA overall cut scale applies to standard round brilliants in the D to Z range. For fancy shapes, compare videos in similar lighting.",
      sections: [
        { heading: "How light travels", body: "Light entering the crown can reflect off the pavilion facets and return through the top. When angles allow too much light to escape through the bottom, parts of the stone look transparent or dull. The table size alone cannot predict this effect." },
        { heading: "What the grade covers", body: "The GIA scale for standard round brilliants runs from Excellent to Poor. It considers brightness, fire and scintillation alongside design and finish. Fancy shapes need a visual comparison of outline, contrast and movement." },
        { heading: "A simple viewing test", body: "Rock two stones slowly under diffuse light. Look for bright facets right up to the rim and watch whether dark areas break into smaller flashes as the angle changes." },
      ],
    },
  ],
  shapes: [
    {
      title: "Round Cut Diamonds", comparison: "cut", text: "A round brilliant has a circular outline and a radial pattern of triangular and kite-shaped facets. Watch the center as the stone turns. Bright flashes should move across the face.",
      sections: [
        { heading: "The brilliant pattern", body: "A typical round brilliant has 57 facets, or 58 with a faceted culet. The alternating pattern of bright and dark facets supplies contrast. Watch a slow rotation to see whether the pattern stays balanced." },
        { heading: "Comparing diameter", body: "Average the minimum and maximum diameters on the report. Two rounds with equal weight can have different spreads, particularly when one carries extra weight below the girdle." },
      ],
    },
    {
      title: "Princess Cut Diamonds", text: "Straight sides and four pointed corners give the princess its square profile. Look for matching side lengths and a setting that shields each corner.",
      sections: [
        { heading: "Choosing a square outline", body: "Compare the lengths of adjacent sides and the symmetry of the corners. A princess cut can have a few broad reflections or many small flashes depending on its pavilion pattern." },
        { heading: "Protecting corners", body: "Ask for a close side view of the setting. Each pointed corner should sit inside a protective seat with metal around the tip." },
      ],
    },
    {
      title: "Cushion Cut Diamonds", text: "Rounded corners soften a square outline. Some cushions have broad flashes, while others have a finer pattern of small reflections. A video helps you distinguish the two.",
      sections: [
        { heading: "Choosing a facet pattern", body: "Some cushions have broad, distinct flashes. Others have a fine, shimmering pattern often called crushed ice. Compare both in motion under the same light." },
        { heading: "Matching the outline", body: "Look at the curve of each side and the radius of the corners. A softly rounded square looks different from a cushion with nearly straight sides, even at the same ratio." },
      ],
    },
    {
      title: "Elongated Cushion Cut Diamonds", text: "Divide length by width to compare proportions. A 9 by 7 mm cushion has a ratio of about 1.29. Look at the curve of the sides as well as the ratio.",
      sections: [
        { heading: "Working out the ratio", body: "A stone measuring 8.4 × 6 mm has a ratio of 1.40. A 7.2 × 6 mm stone measures 1.20. Compare the two at the same width to judge how much extra length you prefer." },
        { heading: "Checking contrast", body: "Tilt the diamond left and right. A dark band across the middle should change as the stone moves. A persistent band can separate the two ends visually." },
      ],
    },
    {
      title: "Radiant Cut Diamonds", text: "Clipped corners frame a brilliant facet pattern. Tilt the stone to check whether a dark band across the middle stays fixed or turns into bright flashes.",
      sections: [
        { heading: "Corners and proportions", body: "Compare the clipped corners in opposing pairs. Larger clips create a softer outline. Smaller clips preserve more of the rectangular silhouette." },
        { heading: "Viewing the centre", body: "Watch for even flashes across the middle as well as at the ends. Compare a square and an elongated radiant against the width of your chosen band." },
      ],
    },
    {
      title: "Emerald Cut Diamonds", text: "Long step facets create broad bands of light. Check the large central table for visible inclusions and compare the evenness of the steps on opposite sides.",
      sections: [
        { heading: "Reading the steps", body: "Watch the long facets switch between light and dark as the stone tilts. Look through the centre for areas where the background remains visible." },
        { heading: "Choosing clarity", body: "The open table can reveal a central inclusion. Check the stone without magnification before deciding whether a higher clarity grade changes the face-up appearance." },
      ],
    },
    {
      title: "Oval Cut Diamonds", text: "An oval combines a curved outline with an elongated profile. Compare the shoulders at each end and watch the shadow across the middle as the stone moves.",
      sections: [
        { heading: "Recognising a bow tie", body: "A bow tie is an area of contrast across an elongated diamond. Hold the stone at arm’s length, then bring it closer. Notice whether the centre brightens as your viewing angle changes." },
        { heading: "Shoulders and ends", body: "Trace the curves from the widest point to each end. Compare fuller shoulders with a narrow ellipse and check that both halves mirror each other." },
      ],
    },
    {
      title: "Marquise Cut Diamonds", text: "Two pointed ends give this shape its length. Check that the tips line up through the center and that the two curved sides mirror each other.",
      sections: [
        { heading: "Checking the silhouette", body: "Draw an imaginary line between the tips. The curved sides should have similar fullness on either side. Compare the shoulders for flat spots and inspect the middle for a persistent dark band." },
        { heading: "Setting direction", body: "A north–south mount follows the finger. An east–west mount spans its width. Check clearance beside neighbouring fingers in both orientations." },
      ],
    },
    {
      title: "Pear Cut Diamonds", text: "A pear joins a rounded end to a single point. Check the symmetry of the shoulders and try the point facing both toward and away from the fingertip.",
      sections: [
        { heading: "Choosing a ratio", body: "Divide length by width. A 9 × 6 mm pear has a 1.50 ratio. Compare a shorter pear at the same width to see whether you prefer a fuller belly or a longer taper." },
        { heading: "Protecting the point", body: "A V-shaped tip or a bezel can shield the point. View the ring from the side to make sure the tip sits inside the metal." },
      ],
    },
    {
      title: "Asscher Cut Diamonds", text: "A square step cut with cropped corners draws the eye toward the center. Look for concentric steps that brighten and darken evenly as you tilt the stone.",
      sections: [
        { heading: "Following the steps", body: "Look straight down through the table and follow the square reflections inward. Tilt slowly to check that opposing corners brighten in a similar sequence." },
        { heading: "Asscher or emerald", body: "Compare the cropped corners and the width of the steps. The square Asscher draws attention inward while a rectangular emerald cut leads the eye along its length." },
      ],
    },
  ],
  "diamonds-types": [
    {
      title: "Lab-Created Diamonds", text: "Natural diamonds form underground. Lab-grown diamonds are crystalline carbon produced by high pressure and high temperature or by chemical vapor deposition. A laboratory report identifies origin. Moissanite and cubic zirconia are separate materials.",
      sections: [
        { heading: "How growth methods differ", body: "In HPHT growth, carbon crystallises on a seed under high pressure and heat. In CVD growth, carbon from a gas deposits on a seed in layers. Both methods produce diamond crystals." },
        { heading: "What the report tells you", body: "Read the identification and comments for origin, growth method and any disclosed treatments. Match the report number with the inscription when one is present." },
        { heading: "Comparing prices", body: "Choose the same shape, measurements and approximate quality before comparing quotes. Separate the centre price from the setting, side stones and manufacturing costs." },
        { heading: "Diamond or simulant?", body: "Moissanite and cubic zirconia have different chemical compositions and optical properties. Ask for the material name on the invoice and an independent grading report for the diamond." },
      ],
    },
    {
      title: "Pear Cut Diamonds", text: "Both natural and lab-grown diamonds can be cut into pears. Shape describes the outline, while origin describes how the crystal formed. When comparing two pears, match their dimensions and inspect the tip for protection.",
      sections: [
        { heading: "Choosing a pear in either origin", body: "Compare the curves on either side of the tip and look for a smoothly rounded base. A wider pear can suit a pendant while a longer taper can emphasise the length of a finger." },
        { heading: "Wearing a pear", body: "Try the point towards the fingertip and then towards the wrist. Check how a wedding band sits beside the rounded end. Ask for a protective tip and have the setting checked if it catches on fabric." },
      ],
    },
  ],
  anatomy: [
    {
      title: "Diamond Anatomy", text: "The table is the large flat facet at the top. The crown slopes down to the girdle, the edge where a setting often grips the stone. Below it, the pavilion narrows to a point or a tiny facet called the culet.",
      sections: [
        { heading: "Table and crown", body: "The table acts as a window into the stone. Crown facets around it bend light as it enters and leaves. Their angles help determine how much coloured fire you see." },
        { heading: "Girdle", body: "The narrow perimeter separates the crown and pavilion. An extremely thin section can be vulnerable at an exposed point. A very thick girdle can add weight without increasing visible width." },
        { heading: "Pavilion and culet", body: "The pavilion forms the lower half. Its facets redirect light towards the viewer. At the bottom, a pointed tip or small flat culet completes the stone. A large culet can appear as a spot through the table." },
      ],
    },
    {
      title: "Reading the proportions", image: null, text: "The table percentage compares table width with the stone diameter on a round diamond. Total depth includes the crown, girdle and pavilion. Compare both figures alongside the crown and pavilion angles.",
      sections: [
        { heading: "A worked example", body: "A round stone measuring 6.40–6.50 × 3.95 mm has an average diameter of 6.45 mm. Divide 3.95 by 6.45 and multiply by 100 for a depth of about 61.2%." },
        { heading: "Using the profile diagram", body: "Read crown height above the girdle and pavilion depth below it. Compare the profile with the height of the basket so you know how far the stone will sit above your finger." },
      ],
    },
  ],
  sparkle: [
    {
      title: "Diamond Sparkle", image: "anatomy-0", text: "Brilliance is reflected white light. Fire is the separation of light into flashes of color. Scintillation describes the flashes and changing contrast you see as the stone, viewer or light moves.",
      sections: [
        { heading: "Brightness, fire and movement", body: "Diffuse daylight spreads light across the stone and makes brightness easier to judge. Small points of light produce stronger rainbow flashes. As the diamond turns, facets alternate between reflection and shadow." },
        { heading: "Why contrast matters", body: "Dark facets beside bright ones make flashes easier to distinguish. Look for contrast that moves with the stone. A large area that stays dark through a slow turn deserves a closer look." },
      ],
    },
    {
      title: "Compare lighting", image: null, text: "Look at the stone by a window to compare overall brightness. Then move under a small overhead light and slowly rotate the ring to see individual flashes of color.",
      sections: [
        { heading: "Compare like for like", body: "Clean both stones, place them side by side and keep your viewing distance constant. Swap their positions to rule out a brighter patch of light. Repeat in the places where you normally wear jewellery." },
        { heading: "Keeping the sparkle", body: "Oil can collect beneath the centre stone and soften its reflections. For an untreated diamond in a secure plain gold setting, use mild soapy water and a soft brush underneath, then rinse over a bowl." },
      ],
    },
  ],
  symmetry: [
    {
      title: "Diamond Symmetry", comparison: "symmetry", text: "Check whether the table sits centrally, the outline is even and corresponding facets meet cleanly. Symmetry describes the precision of these relationships. Polish describes the finish of each facet surface.",
      sections: [
        { heading: "Outline and facet symmetry", body: "Outline symmetry concerns the overall shape. Facet symmetry concerns the placement and alignment of individual facets. A centred table, an even girdle and consistent intersections are useful starting points." },
        { heading: "What causes asymmetry?", body: "A cutter may work around an inclusion or preserve weight from an irregular crystal. The result can be uneven shoulders, an off-centre culet or facets that meet at different heights." },
        { heading: "Reading the report", body: "Compare the symmetry grade with polish and overall cut where supplied. A high finish grade describes precision. Judge brightness separately in a moving image." },
        { heading: "How to compare value", body: "View stones of similar shape and size side by side. If a grade difference is visible only under magnification, decide whether you would notice it on your hand before paying more." },
      ],
    },
  ],
  "ring-styles": [
    {
      title: "Solitaire Rings", text: "A single center stone sets the silhouette. Compare narrow and wide bands with the same stone, then check the basket height to see whether a wedding band can sit flush.",
      sections: [
        { heading: "How the setting changes the look", body: "A narrow band makes the centre appear wider by contrast. A wider band adds visual weight and can help balance a large centre. Try both at the same stone diameter." },
        { heading: "Height and cost", body: "A high basket can leave room for a straight wedding band. A low basket sits closer to the hand. Ask for separate quotes for the stone and mount so you can compare the effect of changing either one." },
      ],
    },
    {
      title: "Pav\u00e9 Style Rings", text: "Rows of small stones follow the band. Compare how far the stones extend around the finger. A plain section under the finger gives a jeweler more room for future sizing.",
      sections: [
        { heading: "How pavé is set", body: "Tiny beads of metal secure closely spaced stones. Micro-pavé uses particularly small stones. A cut-down edge exposes more of each stone from the side." },
        { heading: "Everyday wear", body: "A half-set band leaves plain metal at the palm and can allow more room for resizing. A full circle of stones gives sparkle from every angle but usually limits resizing." },
      ],
    },
    {
      title: "Side Stone Rings", text: "Smaller diamonds draw the eye along the shoulders. Tapered baguettes create long reflections, while round accent stones add smaller flashes.",
      sections: [
        { heading: "Balancing the centre", body: "Compare the combined width of the stones across your finger. Graduated sides create a gentle taper. Equal-sized accents produce a more continuous line of light." },
        { heading: "Matching cuts", body: "Tapered baguettes echo an emerald cut’s long steps. Round accents add smaller flashes beside an oval. Look for a pair with similar brightness and dimensions." },
      ],
    },
    {
      title: "Three Stone Rings", text: "Two distinct side stones flank the center. Compare their combined width with your finger and check that the outer stones sit comfortably between neighboring fingers.",
      sections: [
        { heading: "Choosing a trio", body: "Three stones can represent the past, present and future. A larger middle stone emphasises the centre, while three similar sizes spread attention across the band." },
        { heading: "Comfort and fit", body: "Check the outer edges against the neighbouring fingers. View the profile to see how the side baskets meet the band and whether a wedding ring can sit alongside." },
      ],
    },
    {
      title: "Halo Rings", text: "Small stones surround the center in the face-up view. A narrow border follows the outline closely, while a contrasting halo can give the ring a different silhouette.",
      sections: [
        { heading: "Choosing the border", body: "A close halo follows the centre outline. A small gap creates a distinct frame. A contrasting shape, such as a cushion halo around a round stone, changes the silhouette." },
        { heading: "Trade-offs", body: "The extra diameter can give more finger coverage. Ask how the smaller stones are secured and whether the jeweller can replace a single accent if needed." },
      ],
    },
    {
      title: "Hidden Halo Rings", text: "The accent stones sit beneath the center stone. Look from the side to see the detail and check how much clearance remains for a wedding band.",
      sections: [
        { heading: "Where the detail sits", body: "A hidden halo may wrap around the basket beneath the girdle or follow the lower gallery rail. Compare side views at eye level to see how much sparkle is visible." },
        { heading: "Stacking with a band", body: "Check the underside before ordering. A wedding band that rubs against exposed halo stones can wear over time. A curved band or spacer can provide clearance." },
      ],
    },
    {
      title: "Vintage Rings", text: "Milgrain edges, engraved shoulders and open metalwork are common vintage-inspired details. Ask which details are hand finished and where the band can be resized.",
      sections: [
        { heading: "Design periods", body: "Victorian pieces often feature floral details. Edwardian designs use fine openwork, while Art Deco rings favour geometric patterns and strong contrasts." },
        { heading: "Original or inspired", body: "For a period piece, ask about repairs and inspect worn claws and thin areas of the band. A new interpretation lets you adapt the profile, stone and metal to your needs." },
      ],
    },
  ],
  "setting-types": [
    {
      title: "Bezel Settings", text: "A full bezel surrounds the edge of the stone in metal. A partial bezel leaves some of the edge visible. Compare how the rim frames the outline and how easily you can reach the underside for cleaning.",
      sections: [
        { heading: "Full and partial bezels", body: "A full rim encloses the outline. A partial bezel grips opposing edges and leaves more of the stone visible. Compare both from above and from the side to see where the metal ends." },
        { heading: "Choosing by shape", body: "A round bezel gives a continuous curve. With an emerald cut, inspect the clipped corners. For a pear or marquise, check that each pointed end sits inside the rim." },
        { heading: "Benefits and compromises", body: "A smooth rim catches less on clothing and helps protect exposed edges. A wide rim can cover part of the face-up outline. Ask to see a sample with a stone close to your own dimensions." },
        { heading: "Care and inspection", body: "Brush beneath the setting where accessible. If the rim lifts, bends or develops a gap, stop wearing the ring until a jeweller checks the seat." },
      ],
    },
    {
      title: "Prong Settings", text: "Prongs grip the stone at separate points. Four prongs reveal more of the outline, while six can emphasize a round shape. V-shaped prongs can protect the tips of pear and marquise diamonds.",
      sections: [
        { heading: "Four or six prongs?", body: "Four leave larger gaps around the stone. Six spread contact around the circumference and can preserve a circular outline. Check the thickness and placement as well as the number." },
        { heading: "Choosing the tips", body: "Rounded tips give a soft finish. Claw tips taper towards the stone. A V-tip wraps a vulnerable point. For a princess cut, check all four corners from above." },
        { heading: "Choosing the basket", body: "A low basket may feel less exposed. A higher head can allow a wedding band to slide under the centre. Compare the total height from the finger to the table." },
        { heading: "When to have it checked", body: "A snagging tip or a clicking sound may indicate a loose stone. Have a jeweller examine the ring before wearing it again. Avoid bending the prongs yourself." },
      ],
    },
  ],
  metals: [
    {
      title: "White Gold", text: "White gold blends gold with lighter metals. A rhodium finish gives many rings a bright white appearance and may need renewal as it wears.",
      sections: [
        { heading: "14K and 18K white gold", body: "14K contains about 58.3% gold and 18K contains 75%. The remaining alloy affects colour and hardness. Ask which metals are present if you need to avoid nickel." },
        { heading: "Rhodium and maintenance", body: "A warmer shade showing through at the palm often means the plating has worn. A jeweller can assess whether the finish needs renewal and check the setting at the same visit." },
        { heading: "Cleaning", body: "Use a soft cloth after wear. Avoid abrasive polishing compounds on plated surfaces. Ask about cleaning restrictions if the ring also contains delicate gemstones." },
      ],
    },
    {
      title: "Yellow Gold", text: "14K gold contains 14 parts gold out of 24. An 18K alloy contains 18 parts and often looks richer in color. Compare both samples in daylight.",
      sections: [
        { heading: "Choosing the shade", body: "Compare 14K and 18K samples against your skin in daylight. A higher gold content usually gives a deeper yellow, while the exact shade depends on the silver and copper in the alloy." },
        { heading: "Surface changes", body: "Other metals in the alloy can react with their surroundings. Wipe away residue after wear and store each piece separately. Ask a jeweller about persistent discolouration before polishing." },
        { heading: "Pairing with diamonds", body: "Yellow prongs can add warmth around the edge of a stone. White prongs on a yellow band create a cooler frame while preserving the colour of the shank." },
      ],
    },
    {
      title: "Rose Gold", text: "Copper gives rose gold its warm tone. The balance of copper, gold and other metals changes the hue. Compare a matching wedding band before choosing the final shade.",
      sections: [
        { heading: "Comparing copper content", body: "14K leaves more room for alloying metals than 18K. A copper-rich 14K mixture can look pinker, while an 18K version often has a softer golden cast. Compare finished samples because recipes vary." },
        { heading: "Does the colour wear away?", body: "In solid rose gold the colour runs through the alloy. A plated piece has a surface layer that can wear. Ask which construction you are buying and how the surface should be maintained." },
      ],
    },
    {
      title: "Platinum", text: "Platinum is naturally white and denser than gold alloys. Try the same band in both metals to compare weight. With everyday wear, platinum develops a soft surface sheen.",
      sections: [
        { heading: "Understanding the stamp", body: "Pt950 indicates 950 parts platinum per thousand. The remaining alloy affects hardness and working properties. Compare a finished sample with white gold in the same width and thickness." },
        { heading: "Platinum or white gold?", body: "Platinum keeps its underlying white hue as it wears. Rhodium-plated white gold can reveal a warmer base. Consider the initial cost, the weight on your hand and how often you prefer to refresh the finish." },
        { heading: "Caring for the surface", body: "Fine marks gradually create a satin-like patina. Leave it in place for a softer look or ask a jeweller to restore the original polish. Have the claws and band checked before refinishing." },
      ],
    },
  ],
};
