import { Flame, Salad, Scale } from 'lucide-react';
import { ScrollReveal } from './reactbits/ScrollReveal';

export function NutritionFoundationsSection() {
  return (
    <>
      {/* Quick Contents Jump Bar */}
      <nav className="res-toc-strip" aria-label="Guide contents">
        <div className="res-container">
          <div className="res-toc-links">
            <span className="res-toc-label">In This Guide:</span>
            <a href="#why-diets-fail">Why Crash Diets Fail</a>
            <a href="#evidence-principles">Fat-Loss Science</a>
            <a href="#indian-plate">Indian Plate Method</a>
            <a href="#portion-control">Portion Guide</a>
            <a href="#protein-guide">Indian Protein Matrix</a>
            <a href="#sample-planner">7-Day Plan Preview</a>
            <a href="#smart-swaps">Healthy Swaps</a>
            <a href="#grocery-list">Grocery Checklist</a>
            <a href="#about-sandhya">Coach Sandhya</a>
            <a href="#faq">FAQs</a>
          </div>
        </div>
      </nav>

      {/* Section 4: Why Most Indian Diet Plans Fail */}
      <section className="res-section res-section--cream" id="why-diets-fail" aria-labelledby="fail-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Understanding the Real Obstacles</p>
            <h2 id="fail-heading" className="res-h2">
              Why Most Indian Diet Plans Fail for Long-Term Fat Loss
            </h2>
            <p className="res-lead">
              Weight loss in Indian households rarely stalls because people lack willpower. It stalls
              because generic internet diet charts collide with everyday Indian cooking, family meals,
              and work routines.
            </p>

            <div className="res-cards-3" style={{ marginBottom: 32 }}>
              <article className="res-card">
                <div className="res-card-icon" aria-hidden="true">
                  <Salad size={22} />
                </div>
                <h3>Carbohydrate-Heavy Default Thalis</h3>
                <p>
                  A typical home lunch often stacks three or four wheat rotis next to rice and potato sabzi,
                  while serving only a thin bowl of watery dal. Without dedicated protein and fibre volume,
                  total energy climbs while hunger returns within two hours.
                </p>
              </article>

              <article className="res-card">
                <div className="res-card-icon" aria-hidden="true">
                  <Flame size={22} />
                </div>
                <h3>Invisible Cooking Oil &amp; Tea-Time Calories</h3>
                <p>
                  Multiple tablespoons of tadka oil, deep-fried evening snacks, or biscuits dunked in sweet
                  milky tea add hundreds of dense calories daily without filling the stomach or preserving
                  lean muscle.
                </p>
              </article>

              <article className="res-card">
                <div className="res-card-icon" aria-hidden="true">
                  <Scale size={22} />
                </div>
                <h3>Extreme 900-Calorie Crash Restrictions</h3>
                <p>
                  Surviving on bland soups, zero-carb rules, or imported exotic salads forces you to cook
                  separately from your family. Within ten to fourteen days, exhaustion and cravings trigger a
                  rebound cycle.
                </p>
              </article>
            </div>

            <p>
              Across more than a decade of coaching working professionals, homemakers, new mothers, and
              NRIs at Sandhya Arora Fitness, the pattern has remained remarkably consistent. Clients do
              not need another harsh two-week detox that demonizes rice, ghee, or wheat roti. What most
              busy Indians actually lack is a structured everyday rhythm—one that keeps family sabzi,
              dal, curd, poha, idli, and eggs in rotation while adjusting portion ratios, evening snack
              quality, and protein distribution.
            </p>
            <p>
              Another overlooked reason Indian fat-loss journeys stall is weekend inconsistency paired with
              all-or-nothing psychology. Eating clean from Monday morning to Friday afternoon on minimal
              food creates severe physical hunger by Friday night. One restaurant biryani meal or social
              gathering then sparks unnecessary guilt, leading people to abandon the plan altogether
              rather than returning smoothly at the very next meal. Learning flexible meal architecture
              replaces fragility with calm repeatability.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5: Evidence-Based Principles of Sustainable Fat Loss */}
      <section className="res-section res-section--white" id="evidence-principles" aria-labelledby="principles-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Grounded in ICMR-NIN, WHO &amp; FSSAI Guidance</p>
            <h2 id="principles-heading" className="res-h2">
              Evidence-Based Principles of Sustainable Fat Loss
            </h2>
            <p className="res-lead">
              Meaningful, sustainable fat loss rests on physiology and daily repeatability—never miracle
              detox teas, fat-burning pills, or arbitrary food bans.
            </p>

            <h3>1. A Moderate, Maintainable Energy Deficit Beats Starvation</h3>
            <p>
              Fat reduction requires consistently consuming slightly less energy than your body expends over
              weeks—not plummeting to dangerously low calorie intakes. Severe energy restriction lowers
              non-exercise daily movement (NEAT), disrupts sleep, worsens irritability, and increases the
              proportion of lean muscle tissue lost alongside fat. As explored further in our{' '}
              <a href="/blogs/articles/weight-loss-vs-fat-loss-guide/" className="res-inline-link">
                Weight Loss vs Fat Loss Guide
              </a>
              , protecting muscle while gradually trimming stored adipose tissue creates healthier metabolic
              momentum and visibly leaner body composition.
            </p>

            <h3>2. Dietary Protein &amp; Fibre Control Hunger Naturally</h3>
            <p>
              Both protein and dietary fibre score far higher on satiety per calorie than refined starch or
              added oil. According to the Indian Council of Medical Research – National Institute of
              Nutrition (ICMR-NIN) <em>Dietary Guidelines for Indians (2024)</em>, adults should derive
              balanced energy across food groups rather than relying heavily on refined cereals, targeting at
              least 25–30 g of dietary fibre daily through intact legumes, whole grains, vegetables, and
              whole fruits. Pairing fibre-rich vegetables with an explicit protein anchor at every main
              meal steadies afternoon blood glucose and calms late-night cravings. For a deeper dive into
              body-composition nutrition, read{' '}
              <a href="/blogs/articles/nutrition-for-fat-loss/" className="res-inline-link">
                Nutrition for Fat Loss: Building Sustainable Daily Habits
              </a>
              .
            </p>

            <h3>3. Aligning Cooking Oils, Hidden Sugars &amp; Micronutrients</h3>
            <p>
              The World Health Organization (WHO) healthy diet guidelines and FSSAI balanced nutrition
              recommendations both advise limiting free sugars and choosing minimally processed whole foods
              with measured cooking fats. In Indian home kitchens, measuring tadka oil with a teaspoon rather
              than pouring directly from a bottle saves unnecessary energy without removing authentic
              aromatics like jeera, haldi, curry leaves, garlic, and ginger. When meals remain colourful and
              flavourful, long-term adherence stops feeling like punishment.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
