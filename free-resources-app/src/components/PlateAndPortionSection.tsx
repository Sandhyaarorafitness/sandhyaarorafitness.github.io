import { useState } from 'react';
import { ScrollReveal } from './reactbits/ScrollReveal';

export function PlateAndPortionSection() {
  const [plateMode, setPlateMode] = useState<'veg' | 'nonveg'>('veg');

  return (
    <>
      {/* Section 6: Balanced Indian Plate Framework */}
      <section className="res-section res-section--alt" id="indian-plate" aria-labelledby="plate-heading">
        <div className="res-container">
          <ScrollReveal>
            <p className="res-eyebrow">Inspired by ICMR-NIN My Plate for the Day</p>
            <h2 id="plate-heading" className="res-h2">
              The 50–25–25 Indian Plate Framework
            </h2>
            <p className="res-lead">
              Before weighing a single ingredient, reshaping the visual proportions of your lunch and
              dinner thali delivers immediate clarity—whether you eat vegetarian or non-vegetarian home food.
            </p>

            <div className="res-tab-row" role="tablist" aria-label="Plate example mode">
              <button
                type="button"
                role="tab"
                aria-selected={plateMode === 'veg'}
                className={`res-tab-btn res-tab-btn--veg ${plateMode === 'veg' ? 'active' : ''}`}
                onClick={() => setPlateMode('veg')}
              >
                Vegetarian Plate Example
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={plateMode === 'nonveg'}
                className={`res-tab-btn res-tab-btn--nonveg ${plateMode === 'nonveg' ? 'active' : ''}`}
                onClick={() => setPlateMode('nonveg')}
              >
                Non-Vegetarian Plate Example
              </button>
            </div>

            <div className="res-plate-layout">
              <div className="res-plate-diagram">
                <div className="res-plate-circle" aria-label="50 percent vegetables, 25 percent protein, 25 percent grains visual plate">
                  <div className="res-plate-half-veg">
                    <span style={{ fontSize: 20 }}>50%</span>
                    <span>Non-Starchy Veg &amp; Salad</span>
                  </div>
                  <div className="res-plate-q-protein">
                    <span style={{ fontSize: 18 }}>25%</span>
                    <span>Protein Anchor</span>
                  </div>
                  <div className="res-plate-q-carbs">
                    <span style={{ fontSize: 18 }}>25%</span>
                    <span>Whole Grains / Starch</span>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: 'var(--muted)', margin: 0 }}>
                  Add 1 small katori plain curd/chaas and 1 measured teaspoon of visible cooking fat per
                  meal for digestion and fat-soluble vitamin absorption.
                </p>
              </div>

              <div className="res-prose">
                {plateMode === 'veg' ? (
                  <>
                    <h3>How a Vegetarian Fat-Loss Thali Looks at Lunch</h3>
                    <p>
                      <strong>Half Plate (50%) Non-Starchy Vegetables &amp; Salad:</strong> Fill half your
                      plate first with sliced cucumber, tomatoes, radish, shredded cabbage, palak, bhindi,
                      lauki, beans, or mixed vegetable poriyal. High water and insoluble fibre volume
                      literally expand gastric stretch receptors, signalling comfort to your brain early.
                    </p>
                    <p>
                      <strong>Quarter Plate (25%) Plant or Dairy Protein:</strong> Pair a thick serving of
                      yellow moong dal, rajma, kala chana, or sambar alongside 70–100 g low-fat paneer, firm
                      tofu, soya chunks, or a generous katori of low-fat curd so the meal crosses the
                      18–22 g protein threshold.
                    </p>
                    <p>
                      <strong>Quarter Plate (25%) Smart Indian Carbohydrates:</strong> Serve 1–2 medium wheat
                      or jowar/bajra phulkas OR 1 measured katori steamed rice/millets. Rather than banning
                      rice or roti, keeping grains in their dedicated quarter eliminates afternoon lethargy.
                    </p>
                  </>
                ) : (
                  <>
                    <h3>How a Non-Vegetarian Fat-Loss Thali Looks at Lunch</h3>
                    <p>
                      <strong>Half Plate (50%) Non-Starchy Vegetables &amp; Salad:</strong> Non-vegetarian
                      plates frequently miss vegetables completely when rice and curry occupy every spoon.
                      Placing crisp kachumber salad plus lightly cooked beans, bhindi, or cabbage poriyal on
                      half the plate protects gut health, potassium intake, and fullness.
                    </p>
                    <p>
                      <strong>Quarter Plate (25%) Lean Animal Protein:</strong> Aim for 120–140 g skinless
                      chicken curry or tawa chicken, 130–150 g regional fish curry, or 2–3 eggs in masala
                      gravy cooked in measured oil rather than deep restaurant cream.
                    </p>
                    <p>
                      <strong>Quarter Plate (25%) Measured Rice or Roti:</strong> Enjoy 1 katori boiled
                      Sona Masoori/Basmati rice or 2 medium rotis next to the curry so post-lunch sleepiness
                      vanishes during afternoon meetings.
                    </p>
                  </>
                )}

                <div className="res-photo-strip" style={{ marginTop: 22 }}>
                  <figure className="res-photo-tile" style={{ margin: 0 }}>
                    <img
                      src="/assets/images/resources/vegetarian-indian-protein-meals.webp"
                      alt="High protein vegetarian Indian meal featuring paneer, dal, and balanced portions"
                      width={500}
                      height={373}
                      loading="lazy"
                    />
                    <figcaption>High-Protein Veg Pairing</figcaption>
                  </figure>
                  <figure className="res-photo-tile" style={{ margin: 0 }}>
                    <img
                      src="/assets/images/resources/indian-nonveg-home-meals.webp"
                      alt="Healthy homemade Indian non-vegetarian meal with spiced grilled chicken, dal, and fresh salad"
                      width={500}
                      height={373}
                      loading="lazy"
                    />
                    <figcaption>Balanced Non-Veg Home Plate</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 7: Practical Portion Control Without Counting Calories Everywhere */}
      <section className="res-section res-section--white" id="portion-control" aria-labelledby="portion-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Zero Obsessive Macro Apps Required</p>
            <h2 id="portion-heading" className="res-h2">
              Practical Portion Control Without Counting Calories Everywhere
            </h2>
            <p className="res-lead">
              Digital kitchen scales can build temporary awareness, but your own hand and everyday steel
              katoris travel effortlessly to family dinners, office cafeterias, and weddings.
            </p>

            <div className="res-table-wrap" style={{ marginBottom: 26 }}>
              <table className="res-table">
                <thead>
                  <tr>
                    <th>Visual / Hand Cue</th>
                    <th>Food Group</th>
                    <th>Everyday Indian Meal Equivalents</th>
                    <th>Practical Fat-Loss Note</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Open Palm</strong> (thickness &amp; width)</td>
                    <td>Protein Anchor</td>
                    <td>80–100 g paneer/tofu, 120 g chicken/fish, or 2 eggs + 1 bowl thick dal</td>
                    <td>Include at least 1 palm portion at breakfast, lunch, and dinner.</td>
                  </tr>
                  <tr>
                    <td><strong>1 Cupped Hand</strong> (or 1 medium katori)</td>
                    <td>Cooked Grains &amp; Carbs</td>
                    <td>150–180 g cooked rice, 1–2 medium 6-inch phulkas, or 1 katori cooked poha/upma</td>
                    <td>Adjust up slightly on heavy strength-training days or taller heights.</td>
                  </tr>
                  <tr>
                    <td><strong>2 Full Cupped Hands / Two Fists</strong></td>
                    <td>Fibrous Sabzi &amp; Salad</td>
                    <td>Bhindi, lauki, palak, beans, carrot-cucumber kachumber, or lightly spiced sambar veg</td>
                    <td>Non-starchy greens add filling crunch at minimal calorie cost.</td>
                  </tr>
                  <tr>
                    <td><strong>1 Thumb Tip / Measured Teaspoon</strong></td>
                    <td>Visible Fats &amp; Nuts</td>
                    <td>1 tsp cooking oil or cow ghee for tadka/phulka brush, or 8–10 mixed almonds/walnuts</td>
                    <td>Liquid oils pack ~45 kcal per tsp; measuring prevents accidental doubling.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Always remember that portion sizing is a living baseline rather than a rigid uniform. A 5-foot-2
              desk worker targeting gentle waist reduction has very different daily energy needs from a
              6-foot man commuting by foot and lifting weights four days weekly. Treat the hand cues above as a
              two-week calibration test: if waist measurements or energy plateau while strength stays steady,
              minor tweaks to cooking fat or evening grains move the needle smoothly without hunger. You can
              also benchmark starting health metrics using our{' '}
              <a href="/bmi-calculator/" className="res-inline-link">
                free Indian BMI Calculator
              </a>{' '}
              and read{' '}
              <a
                href="/blogs/articles/why-youre-working-out-but-not-losing-weight/"
                className="res-inline-link"
              >
                Why You&apos;re Working Out But Not Losing Weight
              </a>{' '}
              for troubleshooting steps.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
