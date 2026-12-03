export interface MealEntry {
  slot: 'Breakfast' | 'Mid-Morning' | 'Lunch' | 'Evening Snack' | 'Dinner';
  dish: string;
  portion: string;
  note: string;
}

export interface DayPlan {
  day: number;
  title: string;
  regionHint: string;
  veg: MealEntry[];
  nonVeg: MealEntry[];
}

export interface ProteinSourceRow {
  food: string;
  category: 'Vegetarian' | 'Non-Vegetarian' | 'Dairy';
  serving: string;
  approxProtein: string;
  practicalUse: string;
}

export interface SubstitutionPair {
  usualHabit: string;
  smarterSwap: string;
  whyItHelps: string;
}

export interface GroceryCategory {
  category: string;
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const DAYS_PREVIEW: DayPlan[] = [
  {
    day: 1,
    title: 'Day 1 — Steady Start with Familiar Kitchen Staples',
    regionHint: 'North & South Indian Friendly',
    veg: [
      {
        slot: 'Breakfast',
        dish: 'Vegetable Poha with Roasted Peanuts & Skim/Low-Fat Curd',
        portion: '1 medium katori cooked poha + 1 tsp peanuts + 1 small bowl curd',
        note: 'Balanced fibre and slow-release morning carbohydrates with mild probiotic dairy support.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Whole Seasonal Fruit + 4 Soaked Almonds',
        portion: '1 medium guava, apple, or papaya bowl + 4 almonds',
        note: 'Chewing whole fruit supplies natural fibre and prevents over-eating at lunch.',
      },
      {
        slot: 'Lunch',
        dish: 'Yellow Moong Dal + Bhindi Sabzi + 2 Phulkas + Cucumber Salad',
        portion: '1.5 katori thick dal + 1 katori sabzi + 2 thin rotis + half plate salad',
        note: 'A classic 50-25-25 Indian thali pairing easily digested dal protein with high-volume greens.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Roasted Makhana with Unsweetened Tea / Black Coffee',
        portion: '1 cupped handful roasted makhana cooked in minimal ghee',
        note: 'Replaces biscuits and fried namkeen while controlling refined oil intake.',
      },
      {
        slot: 'Dinner',
        dish: 'Grilled Paneer & Vegetable Bowl or Paneer Bhurji + 1 Phulka',
        portion: '80–100 g low-fat paneer + sautéed veggies + 1 roti',
        note: 'Higher evening protein improves overnight satiety without heavy post-dinner sluggishness.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: '2 Boiled Eggs + 1–2 Slices Whole-Wheat Toast + Tomato & Cucumber',
        portion: '2 whole eggs (or 1 whole + 2 whites) + 1–2 slices bread',
        note: 'Delivers ~12–15 g complete bioavailable morning protein to curb mid-day cravings.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Guava or Orange + Green Tea',
        portion: '1 medium whole fruit',
        note: 'Vitamin C + potassium hydration boost without sugary tea-time snacks.',
      },
      {
        slot: 'Lunch',
        dish: 'Home-Style Chicken Curry + Steamed Rice + Kachumber Salad',
        portion: '120–140 g skinless chicken + 1 katori cooked rice + half plate salad',
        note: 'Controlled oil masala gravy keeps rice comforting while meeting midday protein needs.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Roasted Chana with Lemon & Chopped Coriander',
        portion: '30 g roasted Bengal gram',
        note: 'Portable, budget-friendly fibre + plant protein crunch for busy workdays.',
      },
      {
        slot: 'Dinner',
        dish: 'Clear Vegetable & Egg Drop Soup OR Egg Bhurji + Mixed Greens',
        portion: '2 eggs + 1 large bowl sautéed spinach/beans + 1 small phulka',
        note: 'Lighter, protein-rich evening meal supporting comfortable digestion before sleep.',
      },
    ],
  },
  {
    day: 2,
    title: 'Day 2 — South Indian Steamed Breakfast & High-Fibre Pulses',
    regionHint: 'South Indian Highlight',
    veg: [
      {
        slot: 'Breakfast',
        dish: 'Steamed Idli with Drumstick & Vegetable Sambar',
        portion: '2–3 medium idlis + 1.5 katori lentil-rich sambar',
        note: 'Fermented rice-lentil batter plus thick sambar offers gentle gut digestibility.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Spiced Buttermilk (Chaas) with Jeera & Mint',
        portion: '1 tall glass (200–250 ml)',
        note: 'Low-calorie hydration and calcium without excess added sugar.',
      },
      {
        slot: 'Lunch',
        dish: 'Punjabi Rajma Masala + Jeera Rice + Curd + Salad',
        portion: '1.5 katori rajma + 1 katori cooked rice + 1 small curd bowl',
        note: 'Legume-grain amino acid complementation forms a filling whole-food combination.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Moong Sprouts Chaat with Onion, Tomato & Lemon',
        portion: '1 bowl steamed/raw green moong sprouts',
        note: 'Light, crisp micronutrient density during the 4–6 PM appetite dip.',
      },
      {
        slot: 'Dinner',
        dish: 'Besan Chilla (Gram Flour Crepes) with Mint Chutney & Stir-Fried Veg',
        portion: '2 medium chillas made in 1 tsp oil + sautéed veggies',
        note: 'Chickpea flour slows post-meal glucose spikes and avoids refined maida.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: '2-Egg Masala Omelette + 2 Small Plain Dosa / 1 Whole-Grain Roti',
        portion: '2 eggs + veggies + 1 tsp oil',
        note: 'Savory egg-vegetable start prevents the post-breakfast sugar crash.',
      },
      {
        slot: 'Mid-Morning',
        dish: '100 g Plain Curd + 1 Small Banana or Pear',
        portion: '1 small katori curd + 1 fruit',
        note: 'Steady natural energy ahead of work calls or midday strength sessions.',
      },
      {
        slot: 'Lunch',
        dish: 'South Indian Style Fish Curry + Red/White Rice + Poriyal Sabzi',
        portion: '120–150 g fish + 1 katori rice + 1.5 katori vegetable poriyal',
        note: 'Fish delivers lean protein and beneficial fatty acids alongside tamarind-spiced vegetables.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Mixed Roasted Seeds & Almonds + Black Coffee / Tea',
        portion: '15–20 g mixed nuts/seeds',
        note: 'Compact healthy fats take just 30 seconds to pack in a laptop bag.',
      },
      {
        slot: 'Dinner',
        dish: 'Tawa-Grilled Tandoori Chicken Tikka + Cucumber Mint Raita',
        portion: '120–140 g chicken breast + half plate grilled bell peppers/onions',
        note: 'High protein-to-calorie ratio that tastes indulgent yet sits lightly at night.',
      },
    ],
  },
  {
    day: 3,
    title: 'Day 3 — Protein-Rich Chilla & Balanced Workday Lunch',
    regionHint: 'Office Lunchbox Ready',
    veg: [
      {
        slot: 'Breakfast',
        dish: 'Moong Dal Chilla Stuffed with Grated Paneer & Coriander',
        portion: '2 medium chillas + 40 g grated paneer filling',
        note: 'Double-protein vegetarian breakfast supplying ~18–20 g protein early in the day.',
      },
      {
        slot: 'Mid-Morning',
        dish: '1 Sliced Pear + Unsweetened Herbal Tea',
        portion: '1 medium pear',
        note: 'Soluble fibre supports healthy digestion and steady fullness.',
      },
      {
        slot: 'Lunch',
        dish: 'Kala Chana Masala + Lauki Sabzi + 2 Phulkas + Raita',
        portion: '1.5 katori black chickpeas + 1 katori gourd + 2 rotis',
        note: 'High-fibre black chana slows digestion and carries well in insulated steel tiffins.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Roasted Soya Nuts or Fox Nuts + Masala Chai (low sugar)',
        portion: '25 g roasted soya / makhana',
        note: 'Savoury crunch with meaningful plant protein rather than packaged cookies.',
      },
      {
        slot: 'Dinner',
        dish: 'Matar Tofu / Bhurji Tofu + Tossed Broccoli & Carrot Bowl',
        portion: '100 g firm tofu + 1 large bowl sautéed seasonal veg',
        note: 'Firm tofu offers solid dairy-free protein with modest calories per serving.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: 'Oats Upma + 2 Boiled Egg Whites + 1 Whole Egg',
        portion: '1 bowl veggie oats upma + eggs',
        note: 'Pairs soluble beta-glucan oats fibre with egg protein for long morning focus.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Tender Coconut Water + Handful Roasted Chana',
        portion: '1 glass + 20 g chana',
        note: 'Replenishes electrolytes smoothly in warm Indian weather.',
      },
      {
        slot: 'Lunch',
        dish: 'Dhaba-Style Chicken Curry (light oil) + 2 Multigrain Rotis + Salad',
        portion: '120 g chicken + 2 phulkas + cucumber-onion salad',
        note: 'Home spices keep flavour high without swimming in excess ghee or cream.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Curd & Chia Bowl or Roasted Peanuts (Measured)',
        portion: '1 small curd bowl or 2 tbsp roasted peanuts',
        note: 'Portioning nuts beforehand prevents mindless desk nibbling.',
      },
      {
        slot: 'Dinner',
        dish: 'Pan-Seared Herb Fish OR Chicken + Masoor Dal + Sautéed Beans',
        portion: '120 g fish/chicken + half bowl dal + half plate greens',
        note: 'Easy 15-minute weeknight dinner keeping evening prep under half an hour.',
      },
    ],
  },
  {
    day: 4,
    title: 'Day 4 — Millet Rotis & Nutrient-Dense Dal Combos',
    regionHint: 'Millet & Tradition Blend',
    veg: [
      {
        slot: 'Breakfast',
        dish: 'Ragi or Oats Porridge with Chopped Apple, Cinnamon & Chia',
        portion: '1 bowl cooked in toned milk or water + fruit',
        note: 'Finger millet (ragi) brings natural calcium alongside warm comforting texture.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Cucumber Sticks + 5–6 Walnuts/Almonds',
        portion: '1 bowl sliced cucumber + measured nuts',
        note: 'Crunchy hydration plus omega-3 alpha-linolenic acid support.',
      },
      {
        slot: 'Lunch',
        dish: 'Dal Tadka (1 tsp ghee) + Palak Paneer + 1–2 Jowar/Wheat Rotis',
        portion: '1 bowl dal + 1 bowl palak paneer + 1–2 rotis',
        note: 'Iron-rich spinach plus dairy protein turns an everyday favourite into a powerhouse lunch.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Steamed Sweet Corn Chaat with Lemon & Black Pepper',
        portion: '1 small bowl (approx. 80–100 g boiled kernels)',
        note: 'A soothing warm street-style snack with none of the butter overload.',
      },
      {
        slot: 'Dinner',
        dish: 'Vegetable Khichdi (Extra Moong Dal) + Roasted Papad + Curd',
        portion: '1.5 bowl dal-heavy khichdi + 1 katori plain curd',
        note: 'Using 1:1 dal-to-rice boosts protein density while preserving true comfort.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: 'Scrambled Eggs with Spinach & Mushrooms + 1 Bhakri / Toast',
        portion: '2 eggs + 1 handful greens + 1 small roti/toast',
        note: 'Micronutrient-rich greens cooked directly into your morning eggs.',
      },
      {
        slot: 'Mid-Morning',
        dish: '1 Medium Orange or Pomegranate Bowl',
        portion: '1 fruit serving',
        note: 'Refreshing antioxidant bite between meetings.',
      },
      {
        slot: 'Lunch',
        dish: 'Egg Curry (2 Eggs) + Steamed Rice + Cabbage Peas Sabzi',
        portion: '2 eggs in onion-tomato gravy + 1 bowl rice + 1.5 bowl sabzi',
        note: 'Simple budget-friendly protein meal available in almost every household.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Shredded Boiled Chicken Chaat OR Unsweetened Lassi',
        portion: '75 g chicken strips with lime OR 200 ml thin lassi',
        note: 'Bridges the evening gap cleanly if dinner will be late.',
      },
      {
        slot: 'Dinner',
        dish: 'Pepper Chicken Stir-Fry with Bell Peppers & Mushrooms',
        portion: '130 g chicken + generous mixed non-starchy veg',
        note: 'High satiety volume with vibrant crunch and minimal starch late at night.',
      },
    ],
  },
  {
    day: 5,
    title: 'Day 5 — Quick Workweek Swaps & Evening Lightness',
    regionHint: 'Busy Professional Pace',
    veg: [
      {
        slot: 'Breakfast',
        dish: '2 Whole-Wheat Vegetable Paratha (dry roasted, brushed ghee) + Curd',
        portion: '1–2 stuffed methi/gobi parathas + 1 generous bowl dahi',
        note: 'Brushing oil after cooking instead of shallow frying halves excess fat cleanly.',
      },
      {
        slot: 'Mid-Morning',
        dish: '1 Bowl Watermelon or Musk Melon',
        portion: '150–200 g cubed melon',
        note: 'Cooling hydration and natural sweetness around ~50–65 kcal.',
      },
      {
        slot: 'Lunch',
        dish: 'Chole Masala + Tossed Salad + 1 Roti + Small Portion Rice',
        portion: '1.5 katori chickpeas + half plate salad + modest grain base',
        note: 'Pairing small portions of either roti or rice keeps energy stable after 2 PM.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Grilled Tofu / Paneer Cubes with Chaat Masala',
        portion: '60 g lightly spiced cubes',
        note: 'Protein-first snacking stabilizes evening hunger far better than plain toast.',
      },
      {
        slot: 'Dinner',
        dish: 'Mixed Veg Sambar + 2 Pesarattu (Green Moong Dosa)',
        portion: '2 thin pesarattu + 1 bowl vegetable sambar',
        note: 'Whole green moong batter brings high fibre and easy South Indian dinner balance.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: 'Besan Chilla (1–2) Paired with 2 Egg Whites or 1 Whole Egg',
        portion: '1 chilla + eggs + green chutney',
        note: 'Easy fusion uniting traditional Indian breakfast flavour with extra egg protein.',
      },
      {
        slot: 'Mid-Morning',
        dish: '1 Apple with 1 tsp Unsweetened Peanut Butter',
        portion: '1 small apple + 1 measured tsp',
        note: 'Pleasant crunch + measured fat keeps taste satisfaction elevated.',
      },
      {
        slot: 'Lunch',
        dish: 'Tandoori Chicken / Roasted Chicken + Yellow Dal + Salad + 1 Roti',
        portion: '130 g chicken + 1 katori dal + half plate greens',
        note: 'Balanced combination whether cooked fresh or prepped two days prior.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Boiled Egg Whites with Black Salt & Pepper',
        portion: '2–3 egg whites',
        note: 'Virtually pure lean protein in under five minutes.',
      },
      {
        slot: 'Dinner',
        dish: 'Steamed or Baked Masala Fish + Sautéed Zucchini, Beans & Soup',
        portion: '130 g fish fillet + abundant warm vegetables',
        note: 'Light, digestible Friday-evening meal that fits social or family dinners.',
      },
    ],
  },
  {
    day: 6,
    title: 'Day 6 — Weekend Comfort Without Derailing Momentum',
    regionHint: 'Weekend Family Meal',
    veg: [
      {
        slot: 'Breakfast',
        dish: 'Semolina (Sooji) Vegetable Upma with Peas + Soya / Roasted Peanuts',
        portion: '1 medium bowl veggie-loaded upma + curd/chutney',
        note: 'Doubling the non-starchy vegetables increases volume per spoonful.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Buttermilk + Seasonal Fruit',
        portion: '1 glass chaas + 1 small fruit',
        note: 'Gentle morning bridge before a wholesome weekend lunch.',
      },
      {
        slot: 'Lunch',
        dish: 'Kadhi Pakora (Baked/Steamed Pakora) OR Besan Kadhi + Rice + Aloo-Gobhi',
        portion: '1.5 bowl besan kadhi + 1 katori rice + dry veg + salad',
        note: 'Steaming or pan-griddling pakoras preserves nostalgic Saturday kadhi-chawal joy.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Bhel Puri Light (Muri + Tomato, Onion, Sprouts, Tamarind)',
        portion: '1 medium bowl light puffed-rice chaat without deep-fried sev overload',
        note: 'High-crunch weekend snack you can share cleanly with family.',
      },
      {
        slot: 'Dinner',
        dish: 'Matar Paneer (Tomato-Onion Base, No Heavy Cream) + 1–2 Phulkas',
        portion: '80 g paneer + green peas + 1–2 rotis + salad',
        note: 'Replacing heavy cashew cream with blended onion-tomato preserves rich gravy.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: '2 Poached or Half-Fry Eggs + 1–2 Slices Sourdough/Whole-Wheat + Tomato',
        portion: '2 eggs + 1 tsp cooking fat',
        note: 'Relaxed Saturday brunch vibe with clear protein accountability.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Chilled Coconut Water or Lime-Mint Soda (Zero Sugar)',
        portion: '1 tall glass',
        note: 'Replaces commercial sodas and packed fruit juices effortlessly.',
      },
      {
        slot: 'Lunch',
        dish: 'Home Chicken Biryani (Measured Rice, Extra Chicken, Light Oil) + Raita',
        portion: '120–140 g chicken pieces + 1 katori biryani rice + veg raita',
        note: 'Yes, you can enjoy weekend biryani when meat ratio rises and oil stays moderate!',
      },
      {
        slot: 'Evening Snack',
        dish: 'Roasted Fox Nuts + Spiced Tea',
        portion: '25 g makhana',
        note: 'Crisp tea-time ritual while socializing without bingeing.',
      },
      {
        slot: 'Dinner',
        dish: 'Homestyle Egg Bhurji or Grilled Fish + 1 Phulka + Salad',
        portion: '2 eggs/120 g fish + half plate crunchy salad',
        note: 'Balances out a richer lunch cleanly without skipping meals.',
      },
    ],
  },
  {
    day: 7,
    title: 'Day 7 — Sunday Reset & Batch Prep Readiness',
    regionHint: 'Sunday Prep & Recharge',
    veg: [
      {
        slot: 'Breakfast',
        dish: 'Pesarattu or Vegetable Uttapam + Sambar & Coconut-Coriander Chutney',
        portion: '2 small veggie uttapams + 1 katori sambar',
        note: 'Satisfying Sunday breakfast with crisp veggies baked straight into the batter.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Fresh Pomegranate & 4 Soaked Almonds',
        portion: 'Half medium pomegranate',
        note: 'Polyphenol-rich refreshing snack while washing weekly greens.',
      },
      {
        slot: 'Lunch',
        dish: 'Arhar/Toor Dal + Bharta (Roasted Brinjal) + 2 Rotis + Boondi/Cucumber Raita',
        portion: '1.5 katori dal + 1 katori baingan bharta + 2 phulkas',
        note: 'Roasted vegetables offer deep smoky flavour with minimal oil needed.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Sprouted Kala Chana & Cucumber Bowl',
        portion: '1 bowl tangy lemon sprouts',
        note: 'Prepped alongside Monday soaking for seamless weekday consistency.',
      },
      {
        slot: 'Dinner',
        dish: 'Vegetable & Tofu Clear Stir-Fry + Warm Lentil Soup',
        portion: '100 g tofu + 1 large bowl hot soup',
        note: 'Resets digestion pleasantly before Monday morning workouts.',
      },
    ],
    nonVeg: [
      {
        slot: 'Breakfast',
        dish: '3-Egg White + 1 Whole Egg Bhurji + 2 Phulkas or Oats Porridge',
        portion: 'Egg bhurji + light roti or toast',
        note: 'High leucine start for Sunday training recovery.',
      },
      {
        slot: 'Mid-Morning',
        dish: 'Papaya Bowl with Squeeze of Lime',
        portion: '1 medium bowl diced papaya',
        note: 'Papain and water content assist light afternoon comfort.',
      },
      {
        slot: 'Lunch',
        dish: 'Homestyle Fish or Chicken Masala + Steamed Rice + Mixed Green Sabzi',
        portion: '130 g lean meat/fish + 1 katori rice + 1.5 katori greens',
        note: 'Classic Sunday table meal eaten calmly with zero guilt.',
      },
      {
        slot: 'Evening Snack',
        dish: 'Low-Fat Curd with Cucumber or Handful Roasted Peanuts',
        portion: '1 katori dahi or 15–20 g peanuts',
        note: 'Simple zero-cook bridge snack while batching weekday proteins.',
      },
      {
        slot: 'Dinner',
        dish: 'Warm Chicken & Vegetable Clear Broth + 1 Multigrain Toast',
        portion: '120 g shredded chicken breast + hearty veggies',
        note: 'Gentle Sunday evening close helping start Monday refreshed.',
      },
    ],
  },
];

export const PROTEIN_MATRIX: ProteinSourceRow[] = [
  {
    food: 'Low-fat Paneer (Homemade / Standard)',
    category: 'Dairy',
    serving: '100 g raw/cooked',
    approxProtein: '~18–20 g',
    practicalUse: 'Bhurji, tawa-grilled cubes, stuffing inside chilla, or palak paneer',
  },
  {
    food: 'Firm Tofu (Soy Bean Curd)',
    category: 'Vegetarian',
    serving: '100 g',
    approxProtein: '~14–16 g',
    practicalUse: 'Higher protein-to-calorie ratio than full-fat paneer; stir-fries & tikka',
  },
  {
    food: 'Soya Chunks / Granules (Dry Weight)',
    category: 'Vegetarian',
    serving: '30 g dry (boiled & squeezed)',
    approxProtein: '~15–16 g',
    practicalUse: 'Budget powerhouse minced into sabzi, pulao, or tawa soya masala',
  },
  {
    food: 'Whole Pulses & Dals (Moong, Masoor, Rajma, Chana)',
    category: 'Vegetarian',
    serving: '30–40 g raw (~1.5 katori thick cooked)',
    approxProtein: '~7–9 g',
    practicalUse: 'Pair with curd/paneer/seeds so total meal protein climbs above 18 g',
  },
  {
    food: 'Plain Curd / Skim Dahi (or Hung Curd)',
    category: 'Dairy',
    serving: '200 g katori',
    approxProtein: '~7–9 g',
    practicalUse: 'Lunch accompaniment, raita, chaas, or hung-curd sandwich spread',
  },
  {
    food: 'Whole Eggs (Boiled / Omelette / Bhurji)',
    category: 'Non-Vegetarian',
    serving: '2 whole large eggs',
    approxProtein: '~12–13 g',
    practicalUse: 'Fastest high-satiety morning protein; add 1–2 whites to scale effortlessly',
  },
  {
    food: 'Skinless Chicken Breast / Thigh Curry Cut',
    category: 'Non-Vegetarian',
    serving: '120–140 g raw weight',
    approxProtein: '~26–30 g',
    practicalUse: 'Batch-marinate on Sunday for quick air-fryer, tawa, or light curry meals',
  },
  {
    food: 'Rohu / Surmai / Tilapia / Pomfret Fish',
    category: 'Non-Vegetarian',
    serving: '130–150 g raw weight',
    approxProtein: '~24–28 g',
    practicalUse: 'Pan-seared turmeric masala fish or light mustard/coconut regional curries',
  },
];

export const SUBSTITUTION_PAIRS: SubstitutionPair[] = [
  {
    usualHabit: 'Deep-fried puri / stuffed paratha soaked in ghee at breakfast',
    smarterSwap: 'Dry-roasted whole-wheat or besan/moong chilla brushed with 1/2 tsp ghee',
    whyItHelps: 'Retains warm traditional flavour while trimming excess invisible cooking fat calories.',
  },
  {
    usualHabit: '2 cups sweet milky chai + 4 cream/digestive biscuits twice daily',
    smarterSwap: 'Lightly spiced chai with 1 tsp or less sugar + roasted makhana or chana',
    whyItHelps: 'Replaces refined flour + palm oil snacks with whole-grain crunch and protein.',
  },
  {
    usualHabit: 'Watery dal + 4–5 rotis + tiny spoonful of aloo sabzi',
    smarterSwap: 'Half-plate crunchy kachumber/sabzi + thick dal + paneer/egg/chicken + 1–2 rotis',
    whyItHelps: 'Flips the meal from carbohydrate-heavy to protein- and fibre-balanced.',
  },
  {
    usualHabit: 'Creamy restaurant paneer butter masala or cheese-loaded takeout',
    smarterSwap: 'Tandoori paneer/chicken tikka + onion-tomato-base gravy + whole phulka',
    whyItHelps: 'Easy social & restaurant decision keeping calorie density substantially lighter.',
  },
  {
    usualHabit: 'Packaged fruit juice, sweetened lassi, or soft drinks with lunch',
    smarterSwap: 'Spiced buttermilk (chaas), lemon water, or a whole seasonal fruit alongside lunch',
    whyItHelps: 'Restores chewing satiety and hydration without liquid sugar spikes.',
  },
];

export const GROCERY_CATEGORIES: GroceryCategory[] = [
  {
    category: 'Pulses, Beans & Grains',
    items: [
      'Yellow moong dal & whole green moong (for chilla/sprouts)',
      'Masoor or toor/arhar dal',
      'Rajma & kala chana (black chickpeas)',
      'Besan (gram flour) & flattened poha',
      'Chakki whole-wheat atta + ragi/jowar atta (optional)',
      'Rice (Sona Masoori / Basmati / brown per family habit)',
    ],
  },
  {
    category: 'Vegetarian, Dairy & Non-Veg Proteins',
    items: [
      'Low-fat curd / dahi & paneer or firm tofu',
      'Soya chunks / granules (Veg pantry backup)',
      'Makhana (fox nuts) & roasted chana',
      'Farm eggs (1–2 dozen tray)',
      'Skinless chicken breast or lean curry-cut pieces',
      'Fresh regional fish fillets or steaks',
    ],
  },
  {
    category: 'High-Volume Sabzi & Salads (50% Plate)',
    items: [
      'Spinach (palak), methi & fresh coriander leaves',
      'Bhindi, lauki, tinda, beans & capsicum',
      'Broccoli / cauliflower / cabbage for stir-fry',
      'Cucumbers, tomatoes, onions, carrots & beetroot',
      'Lemons, ginger, garlic & green chillies',
    ],
  },
  {
    category: 'Whole Fruits, Healthy Fats & Tea-Time',
    items: [
      'Guava, apples, papaya, oranges, or watermelon',
      'Measured raw almonds, walnuts & peanuts',
      'Mustard oil / groundnut oil / ghee (measured by tsp)',
      'Jeera, haldi, ajwain, cinnamon & black pepper',
      'Black coffee / green tea / loose tea leaves',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Can I eat rice and roti in an Indian diet plan for weight loss?',
    answer:
      'Yes. Neither rice nor roti stops weight loss when overall portions match your energy needs. The real challenge in many Indian households is eating three to four rotis or a large heap of rice with only a tiny spoonful of watery dal and almost no vegetables. By applying the quarter-plate carbohydrate rule alongside half a plate of sabzi/salad and a clear protein source, home-cooked phulkas, millets, and rice fit comfortably into sustainable fat loss.',
  },
  {
    question: 'Is this 7-day Indian weight loss diet plan suitable for both vegetarians and non-vegetarians?',
    answer:
      'Yes. Rather than forcing a generic chicken-for-paneer swap, the 16-page PDF guide contains two independently planned 7-day dietary tracks: a full Vegetarian schedule built around idli-sambar, besan chilla, moong dal chilla, sprouts, tofu, paneer, rajma, chana, curd, and dal-roti, and a balanced Non-Vegetarian schedule weaving boiled/bhurji eggs, grilled or home-style chicken, and regional fish curries into realistic Indian family meals.',
  },
  {
    question: 'How much protein do I need per day on an Indian fat-loss plan?',
    answer:
      'For healthy sedentary adults, ICMR-NIN baseline requirements begin around 0.83 g per kg of body weight per day. However, during intentional weight loss or active strength training, aiming closer to 1.0–1.4 g per kg of ideal body weight (split evenly across breakfast, lunch, evening snack, and dinner) helps protect lean muscle tissue and improves fullness between meals. Individuals with kidney or medical conditions should confirm targets with their physician.',
  },
  {
    question: 'How do I access the downloadable 16-page PDF after filling the form?',
    answer:
      'Enter your name, email address, goal, and food preference in the download form on this page. As soon as you click submit, the full 16-page PDF document opens directly in your browser and provides a one-click Save File button for mobile, tablet, or desktop.',
  },
  {
    question: 'Does the guide require expensive protein powders, exotic berries, or imported foods?',
    answer:
      'No. Every breakfast, lunch, snack, and dinner inside this planner uses everyday ingredients found in Indian kitchens and supermarkets—including dal, chana, rajma, curd, paneer, tofu, poha, idli, local seasonal fruits, cucumber-tomato salad, eggs, and homestyle chicken or fish. Protein supplements are never mandatory unless your personal coach and physician decide they help convenience.',
  },
  {
    question: 'Should I consult a healthcare professional before starting any diet change?',
    answer:
      'Yes. This guide is an educational general wellness resource, not individualized medical nutrition therapy. Always check with your doctor or registered clinical dietitian before changing your diet if you are managing type 1/2 diabetes on medication, hypothyroidism, PCOS, kidney or liver conditions, hypertension, pregnancy, breastfeeding, or any eating disorder history.',
  },
];
