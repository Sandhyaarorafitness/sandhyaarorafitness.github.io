import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { GROCERY_CATEGORIES, SUBSTITUTION_PAIRS } from '../data/mealPlansData';

export function SwapsPrepAndGrocerySection() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const totalItems = GROCERY_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);
  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <>
      {/* Section 11: Healthy Indian Food Substitutions */}
      <section className="res-section res-section--alt" id="smart-swaps" aria-labelledby="swaps-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Upgrade Without Deprivation</p>
            <h2 id="swaps-heading" className="res-h2">
              Healthy Indian Food Substitutions &amp; Cooking Adjustments
            </h2>
            <p className="res-lead">
              Lasting change rarely arrives by giving up everything you love overnight. Upgrading preparation
              methods preserves cultural satisfaction while reshaping daily calorie balance.
            </p>

            <div className="res-table-wrap" style={{ marginBottom: 24 }}>
              <table className="res-table">
                <thead>
                  <tr>
                    <th>Common Habit That Stalls Progress</th>
                    <th>Coach-Approved Smarter Indian Swap</th>
                    <th>Why This Adjustment Works</th>
                  </tr>
                </thead>
                <tbody>
                  {SUBSTITUTION_PAIRS.map((pair) => (
                    <tr key={pair.usualHabit}>
                      <td>{pair.usualHabit}</td>
                      <td><strong>{pair.smarterSwap}</strong></td>
                      <td>{pair.whyItHelps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Notice how none of these swaps banish traditional Indian flavours. Replacing soaked batters or
              deep-fried textures with dry tawa roasting, steaming, baking, air-frying, or finishing a warm
              phulka with a light 1/2 teaspoon brush of ghee cuts excess lipid energy cleanly while honoring
              household cooking habits. When dining with family or eating out at restaurants, applying a
              simple two-step filter—ordering one dry tandoori protein starter plus onion-tomato sabzi or dal
              instead of rich butter-cream gravies—keeps social weekends effortless.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 12: Interactive Weekly Grocery Checklist */}
      <section className="res-section res-section--white" id="grocery-list" aria-labelledby="grocery-heading">
        <div className="res-container">
          <ScrollReveal>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: 16,
                marginBottom: 26,
              }}
            >
              <div>
                <p className="res-eyebrow">Shop Once, Eat Calmly All Week</p>
                <h2 id="grocery-heading" className="res-h2" style={{ marginBottom: 8 }}>
                  Interactive Weekly Indian Grocery Checklist
                </h2>
                <p className="res-lead" style={{ marginBottom: 0 }}>
                  Tick off items already stocked in your pantry before heading to the sabji mandi or
                  ordering weekly groceries ({completedCount} of {totalItems} checked).
                </p>
              </div>
              <button type="button" className="btn-outline-dark" onClick={resetChecklist}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Reset Checklist</span>
              </button>
            </div>

            <div className="res-checklist-grid">
              {GROCERY_CATEGORIES.map((group) => (
                <div key={group.category} className="res-check-cat">
                  <h3>{group.category}</h3>
                  <ul className="res-check-list">
                    {group.items.map((item) => {
                      const key = `${group.category}:${item}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={key} className={`res-check-item ${checked ? 'checked' : ''}`}>
                          <label>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleItem(key)}
                            />
                            <span>{item}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 13 & Section 14: Meal Prep, Consistency, Hydration, Activity & Recovery */}
      <section className="res-section res-section--cream" id="habits-prep" aria-labelledby="habits-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Built for Busy Professionals &amp; Families</p>
            <h2 id="habits-heading" className="res-h2">
              7-Day Meal Prep, Hydration, Fibre &amp; Lifestyle Recovery Strategy
            </h2>
            <p className="res-lead">
              Consistent nutrition requires far less kitchen hours than most people assume when you automate
              three simple Sunday bottlenecks and respect daily recovery habits.
            </p>

            <h3>Three 30-Minute Indian Batch Prep Habits That Save Hours</h3>
            <p>
              Rather than freezing stale weekday containers that few Indian families enjoy eating, focus on{' '}
              <strong>component prepping</strong>. First, soak and pressure-cook a base batch of kala chana,
              rajma, or sprouts twice weekly so high-fibre protein bowls assemble in under five minutes.
              Second, wash, chop, and store two sturdy greens or salad vegetables (cucumbers, carrots, beans,
              bell peppers) in paper-lined airtight boxes so the half-plate rule happens automatically during
              hectic work lunches. Third, pre-marinate 2–3 portions of paneer, tofu, or skinless chicken in
              simple ginger-garlic, curd, and spice rubs—cutting fresh evening tawa cooking down to ten
              minutes.
            </p>

            <h3>Hydration, Fibre Targets &amp; Daily Step Momentum</h3>
            <p>
              Mild afternoon dehydration in warm climates frequently disguises itself as 4 PM biscuit cravings.
              Keeping a 1-litre bottle nearby and pairing meals with plain water, lemon water, or spiced
              buttermilk (chaas) steadies focus effortlessly. Alongside hydration and 25–30 g of dietary fibre
              from whole fruits, vegetables, and legumes, WHO physical activity standards highlight the power
              of regular brisk walking plus two to three weekly sessions of resistance training. Strength work
              sends a clear physiological signal telling your body to retain lean muscle tone while dipping into
              stored fat reserves. Paired with 7–8 hours of regular sleep—which regulates appetite hormones
              ghrelin and leptin—your seven-day meal structure stops feeling like an uphill climb.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
