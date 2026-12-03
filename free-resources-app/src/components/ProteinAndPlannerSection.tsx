import { useState } from 'react';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { DAYS_PREVIEW, PROTEIN_MATRIX } from '../data/mealPlansData';

export function ProteinAndPlannerSection() {
  const [proteinFilter, setProteinFilter] = useState<'All' | 'Vegetarian' | 'Dairy' | 'Non-Vegetarian'>('All');
  const [planTrack, setPlanTrack] = useState<'veg' | 'nonVeg'>('veg');
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const visibleProteins =
    proteinFilter === 'All'
      ? PROTEIN_MATRIX
      : PROTEIN_MATRIX.filter((row) => row.category === proteinFilter);

  const activeDayPlan = DAYS_PREVIEW.find((d) => d.day === selectedDay) ?? DAYS_PREVIEW[0];
  const meals = planTrack === 'veg' ? activeDayPlan.veg : activeDayPlan.nonVeg;

  return (
    <>
      {/* Section 8: Vegetarian & Non-Vegetarian Protein Sources */}
      <section className="res-section res-section--cream" id="protein-guide" aria-labelledby="protein-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Protecting Muscle During Fat Loss</p>
            <h2 id="protein-heading" className="res-h2">
              Vegetarian &amp; Non-Vegetarian Protein Sources in Indian Diets
            </h2>
            <p className="res-lead">
              A classic pitfall in Indian weight-loss diets is piling all protein into dinner alone
              while eating nearly zero protein at breakfast and tea time.
            </p>

            <p>
              Both the ICMR-NIN Indian Food Composition Tables (IFCT 2017) and WHO recommendations highlight
              why vegetarians benefit enormously from intentional combination—not starvation. Single plant
              staples such as wheat or dal carry limiting amino acids, whereas combining cereal + legume
              (idli + sambar, dal + rice, rajma + chawal, or besan + paneer) naturally completes the
              essential amino acid spectrum across the day. Spreading roughly 18–25 g of protein across
              breakfast, lunch, and dinner—supported by a 6–10 g high-satiety snack—keeps hunger muted all
              week. Read our{' '}
              <a
                href="/blogs/articles/the-ultimate-guide-to-protein-for-athletic-performance-how-much-do-you-really-need/"
                className="res-inline-link"
              >
                Practical Protein Guide
              </a>{' '}
              for deeper physiological context.
            </p>

            <div className="res-tab-row" role="group" aria-label="Filter protein table by dietary category">
              {(['All', 'Vegetarian', 'Dairy', 'Non-Vegetarian'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`res-tab-btn ${proteinFilter === cat ? 'active' : ''}`}
                  onClick={() => setProteinFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="res-table-wrap">
              <table className="res-table">
                <thead>
                  <tr>
                    <th>Indian Protein Food</th>
                    <th>Track</th>
                    <th>Realistic Serving</th>
                    <th>Approx. Protein</th>
                    <th>Best Way to Fit Daily</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleProteins.map((row) => (
                    <tr key={row.food}>
                      <td><strong>{row.food}</strong></td>
                      <td>{row.category}</td>
                      <td>{row.serving}</td>
                      <td><strong>{row.approxProtein}</strong></td>
                      <td>{row.practicalUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 9 + Section 10: Meal Structure & Interactive 7-Day Veg/Non-Veg Planner Explorer */}
      <section className="res-section res-section--white" id="sample-planner" aria-labelledby="planner-heading">
        <div className="res-container">
          <ScrollReveal>
            <p className="res-eyebrow">Preview Both 7-Day Tracks Before Downloading</p>
            <h2 id="planner-heading" className="res-h2">
              How the 7-Day Indian Fat-Loss Meal Planner Is Structured
            </h2>
            <p className="res-lead">
              Every single day inside the downloadable PDF separates Vegetarian and Non-Vegetarian recipes
              independently—so neither group gets treated as an afterthought. Switch tracks and explore
              all seven sample days below.
            </p>

            <div className="res-prose" style={{ marginBottom: 28 }}>
              <p>
                Each day follows five calm eating windows: an energizing{' '}
                <strong>Breakfast</strong> that fronts early protein and soluble fibre; a light{' '}
                <strong>Mid-Morning</strong> whole fruit or buttermilk reset; a full{' '}
                <strong>50–25–25 Home Lunch</strong> engineered for energy rather than afternoon naps; a
                crunchy, pre-portioned <strong>4–6 PM Snack</strong> preventing post-work bingeing; and an
                easily digested <strong>Protein-First Dinner</strong>. Explore more training-day food ideas
                in our{' '}
                <a
                  href="/blogs/articles/what-to-eat-before-gym-indian-pre-workout-meal-plan/"
                  className="res-inline-link"
                >
                  Indian Pre-Workout Meal Plan guide
                </a>
                .
              </p>
            </div>

            <div
              style={{
                background: 'var(--cream)',
                border: '1px solid var(--border)',
                borderRadius: 22,
                padding: '26px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 16,
                  alignItems: 'center',
                  marginBottom: 18,
                }}
              >
                <div className="res-tab-row" style={{ marginBottom: 0 }} role="tablist" aria-label="Dietary plan track">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={planTrack === 'veg'}
                    className={`res-tab-btn res-tab-btn--veg ${planTrack === 'veg' ? 'active' : ''}`}
                    onClick={() => setPlanTrack('veg')}
                  >
                    Option A: Vegetarian Plan
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={planTrack === 'nonVeg'}
                    className={`res-tab-btn res-tab-btn--nonveg ${planTrack === 'nonVeg' ? 'active' : ''}`}
                    onClick={() => setPlanTrack('nonVeg')}
                  >
                    Option B: Non-Vegetarian Plan
                  </button>
                </div>

                <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--muted)' }}>
                  {activeDayPlan.regionHint}
                </span>
              </div>

              <div className="res-day-pills" role="tablist" aria-label="Select day 1 to 7">
                {DAYS_PREVIEW.map((d) => (
                  <button
                    key={d.day}
                    type="button"
                    role="tab"
                    aria-selected={selectedDay === d.day}
                    className={`res-day-pill ${selectedDay === d.day ? 'active' : ''}`}
                    onClick={() => setSelectedDay(d.day)}
                  >
                    Day {d.day}
                  </button>
                ))}
              </div>

              <h3 className="res-h3" style={{ marginBottom: 18 }}>
                {activeDayPlan.title}
              </h3>

              <div className="res-meal-slot-grid">
                {meals.map((meal) => (
                  <article key={meal.slot} className="res-meal-slot">
                    <span className="res-meal-tag">{meal.slot}</span>
                    <h4>{meal.dish}</h4>
                    <span className="res-meal-portion">{meal.portion}</span>
                    <p>{meal.note}</p>
                  </article>
                ))}
              </div>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 14.5, color: 'var(--text)', fontWeight: 500 }}>
                  Want the printable 16-page PDF with full cooking tips, exact alternatives, and weekly
                  sheets?
                </span>
                <a href="#download-planner" className="btn-primary">
                  Open the Printable 16-Page PDF
                </a>
              </div>
            </div>

            <div className="res-photo-strip" style={{ marginTop: 28 }}>
              <figure className="res-photo-tile" style={{ margin: 0 }}>
                <img
                  src="/assets/images/resources/indian-healthy-breakfast-poha-chilla.webp"
                  alt="Indian fat-loss breakfast spread featuring vegetable poha and protein-packed chilla"
                  width={500}
                  height={373}
                  loading="lazy"
                />
                <figcaption>Everyday Breakfast Rotation: Poha, Besan Chilla &amp; Curd</figcaption>
              </figure>
              <figure className="res-photo-tile" style={{ margin: 0 }}>
                <img
                  src="/assets/images/resources/rajma-tofu-indian-meals.webp"
                  alt="Home-cooked rajma bowl paired with tofu and crunchy vegetables"
                  width={500}
                  height={373}
                  loading="lazy"
                />
                <figcaption>Smart Fiber &amp; Plant-Protein Combinations</figcaption>
              </figure>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
