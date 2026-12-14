import { useState } from 'react';
import { Calendar, CheckCircle2, Dumbbell, HeartHandshake, Lock, ShieldAlert } from 'lucide-react';
import { ScrollReveal } from '../reactbits/ScrollReveal';
import {
  EQUIPMENT_SWAPS,
  LOCKED_WORKOUT_PREVIEWS,
  PROGRESSION_PILLARS,
  WARMUP_MOVES,
  WORKOUT_A_SAMPLE_ROWS,
} from '../../data/strengthPlanData';

export function StrengthCurriculumSections() {
  const [selectedTab, setSelectedTab] = useState<'A' | 'B' | 'C' | 'upgrade'>('A');

  const lockedSession = LOCKED_WORKOUT_PREVIEWS.find((s) => s.id === selectedTab);

  return (
    <>
      {/* Why Beginner Women Need Calm Home Structure */}
      <section className="res-section res-section--cream" id="why-starter-plan" aria-labelledby="why-starter-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Built Around Real Indian Homes &amp; Busy Weeks</p>
            <h2 id="why-starter-heading" className="res-h2">
              Why Many Women Put Off Strength Training—And How to Start Safely
            </h2>
            <p className="res-lead">
              Most Indian women between 22 and 55 are already carrying heavy mental and physical workloads
              across jobs, commuting, and home responsibilities. Avoiding gyms rarely stems from laziness;
              it usually comes from programs ignoring tight spaces, unsure movement posture, and limited hours.
            </p>

            <div className="res-cards-3" style={{ marginBottom: 30 }}>
              <article className="res-card">
                <div className="res-card-icon" aria-hidden="true">
                  <Calendar size={22} />
                </div>
                <h3>Three Short Sessions, Not Six Exhausting Days</h3>
                <p>
                  Both the World Health Organization (WHO 2020) and ICMR-NIN Dietary Guidelines for Indians
                  (2024) emphasize strengthening major muscle groups on two or more days weekly. Three
                  30–40 minute full-body workouts keep your schedule manageable while spacing clean 48-hour
                  recovery windows.
                </p>
              </article>

              <article className="res-card">
                <div className="res-card-icon" aria-hidden="true">
                  <Dumbbell size={22} />
                </div>
                <h3>Everyday Kitchen &amp; Bedroom Gear</h3>
                <p>
                  You never need intimidating racks or expensive equipment on day one. A folded cotton dari
                  or exercise mat, a dining chair, wall space, and optional 1-litre water bottles or a
                  school/laptop backpack filled with books cover every single exercise.
                </p>
              </article>

              <article className="res-card">
                <div className="res-card-icon" aria-hidden="true">
                  <HeartHandshake size={22} />
                </div>
                <h3>Finish With Energy Left Over</h3>
                <p>
                  Rather than pushing until legs shake or waking up overly stiff, beginner workouts teach
                  you to stop each set feeling as though two or three clean repetitions remain in reserve
                  (effort 7–8 out of 10). That keeps consistency welcoming week after week.
                </p>
              </article>
            </div>

            <p>
              Whether you live in Delhi, Mumbai, Bengaluru, or part of the Indian diaspora abroad, real
              strength does not announce itself through extreme soreness or punishing diet rules. It shows
              up gradually—carrying heavy pressure cookers or grocery bags with steady wrists, stepping up
              two flights of stairs without winding out of breath, sitting comfortably upright through long
              work calls, and ending busy evenings with steadier joint support. Explore our{' '}
              <a href="/services/online-fitness-coach/" className="res-inline-link">
                Online Coaching Programs
              </a>{' '}
              or read our companion{' '}
              <a href="/free-fitness-resources/indian-weight-loss-diet-plan/" className="res-inline-link">
                7-Day Indian Meal Planner Guide
              </a>{' '}
              if you also want structured everyday Indian home meals.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Equipment Substitutions */}
      <section className="res-section res-section--white" id="home-equipment" aria-labelledby="equip-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Minimal Setup Checklist</p>
            <h2 id="equip-heading" className="res-h2">
              Household Equipment &amp; Zero-Equipment Substitutes
            </h2>
            <p className="res-lead">
              Every single movement in this 4-week guide includes a pure bodyweight progression so nothing
              stops you from starting tonight—even while travelling or staying in a compact flat.
            </p>

            <div className="res-table-wrap">
              <table className="res-table">
                <thead>
                  <tr>
                    <th>Everyday Home Item</th>
                    <th>How We Use It Across Weeks 1–4</th>
                    <th>Zero-Equipment / Travel Alternative</th>
                  </tr>
                </thead>
                <tbody>
                  {EQUIPMENT_SWAPS.map((item) => (
                    <tr key={item.householdItem}>
                      <td><strong>{item.householdItem}</strong></td>
                      <td>{item.roleInPlan}</td>
                      <td>{item.bodyweightFallback}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Safety Screen & 5-8 Min Warm-Up */}
      <section className="res-section res-section--alt" id="safety-warmup" aria-labelledby="warmup-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">Safety First, Every Single Workout</p>
            <h2 id="warmup-heading" className="res-h2">
              Pre-Start Health Screening, Warm-Up &amp; Stop Rules
            </h2>

            <div
              style={{
                background: 'var(--white)',
                borderLeft: '4px solid var(--sage)',
                borderRadius: 14,
                padding: '20px 24px',
                marginBottom: 28,
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <ShieldAlert size={20} color="#1E4D3B" aria-hidden="true" />
                <strong style={{ fontSize: 16, color: 'var(--dark)' }}>
                  Check With Your Doctor or Physiotherapist First If Needed
                </strong>
              </div>
              <p style={{ margin: '0 0 10px', fontSize: 15 }}>
                This 4-week starter plan is general fitness education, not individualised medical advice.
                Always seek clearance first if you are pregnant or recently postpartum, managing heart or
                blood-pressure conditions, diabetes, osteoporosis, joint, spine or pelvic-floor symptoms,
                recovering from recent injury or surgery, or feel unsure.
              </p>
              <p style={{ margin: 0, fontSize: 15 }}>
                <strong>Clear Stop Rules:</strong> Stop immediately and seek qualified advice if you feel
                chest pain, dizziness, unusual shortness of breath, sharp or worsening joint pain, or any
                numbness/tingling.
              </p>
            </div>

            <h3>5–8 Minute Gentle Warm-Up Before Every Workout</h3>
            <p>
              Spending five minutes awakening stiff neck muscles, mid-back posture, hips, and knees improves
              joint comfort noticeably—especially after hours at a laptop or kitchen counter.
            </p>

            <div className="res-table-wrap">
              <table className="res-table">
                <thead>
                  <tr>
                    <th>Warm-Up Movement</th>
                    <th>Count / Duration</th>
                    <th>Plain Technique Focus</th>
                  </tr>
                </thead>
                <tbody>
                  {WARMUP_MOVES.map((w) => (
                    <tr key={w.move}>
                      <td><strong>{w.move}</strong></td>
                      <td>{w.duration}</td>
                      <td>{w.cue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Workout A, B, C Explorer */}
      <section className="res-section res-section--white" id="workouts-explorer" aria-labelledby="workouts-heading">
        <div className="res-container">
          <ScrollReveal>
            <p className="res-eyebrow">Three Balanced Non-Consecutive Sessions</p>
            <h2 id="workouts-heading" className="res-h2">
              Inside Workouts A, B &amp; C Across Weeks 1–4
            </h2>
            <p className="res-lead">
              Each day balances all six primary movement patterns—squat, hip hinge/bridge, lunge/step-up,
              push, pull/row, and core stability—using completely distinct exercise combinations so training
              feels engaging rather than repetitive.
            </p>

            <div
              style={{
                background: 'var(--cream)',
                border: '1px solid var(--border)',
                borderRadius: 22,
                padding: 26,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 14,
                  alignItems: 'center',
                  marginBottom: 18,
                }}
              >
                <div className="res-day-pills" style={{ marginBottom: 0 }} role="tablist" aria-label="Sample workout A and locked sessions inside PDF">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedTab === 'A'}
                    className={`res-day-pill ${selectedTab === 'A' ? 'active' : ''}`}
                    onClick={() => setSelectedTab('A')}
                  >
                    Workout A (Free Sample)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedTab === 'B'}
                    className={`res-day-pill ${selectedTab === 'B' ? 'active' : ''}`}
                    onClick={() => setSelectedTab('B')}
                  >
                    Workout B (In PDF)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedTab === 'C'}
                    className={`res-day-pill ${selectedTab === 'C' ? 'active' : ''}`}
                    onClick={() => setSelectedTab('C')}
                  >
                    Workout C (In PDF)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedTab === 'upgrade'}
                    className={`res-day-pill ${selectedTab === 'upgrade' ? 'active' : ''}`}
                    onClick={() => setSelectedTab('upgrade')}
                  >
                    Weeks 3–4 Upgrades (In PDF)
                  </button>
                </div>
              </div>

              {selectedTab === 'A' ? (
                <>
                  <h3 className="res-h3" style={{ marginBottom: 6 }}>
                    Sample Session: Workout A — Weeks 1–2 Foundation
                  </h3>
                  <p style={{ fontSize: 14.5, color: 'var(--muted)', margin: '0 0 18px' }}>
                    <strong>Setup:</strong> Mat / blanket, sturdy dining chair, wall, optional 1 L bottle or towel/band.
                    Preview Day 1 below; Workouts B, C, and all Weeks 3–4 upgrades unlock inside the PDF.
                  </p>

                  <div className="res-table-wrap">
                    <table className="res-table">
                      <thead>
                        <tr>
                          <th>Pattern</th>
                          <th>Weeks 1–2 Sample Exercise</th>
                          <th>Sets × Reps</th>
                          <th>Form Cue</th>
                          <th>Easier / Harder Variants</th>
                        </tr>
                      </thead>
                      <tbody>
                        {WORKOUT_A_SAMPLE_ROWS.map((ex) => (
                          <tr key={ex.exercise}>
                            <td><strong>{ex.pattern}</strong></td>
                            <td><strong>{ex.exercise}</strong></td>
                            <td>{ex.wks12}</td>
                            <td>{ex.formCue}</td>
                            <td>
                              <div><strong>Easier:</strong> {ex.easier}</div>
                              <div><strong>Harder:</strong> {ex.harder}</div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : lockedSession ? (
                <div className="res-gated-card">
                  <span className="res-gated-badge">
                    <Lock size={14} aria-hidden="true" />
                    Included in Printable 4-Page PDF
                  </span>
                  <h3 className="res-h3" style={{ margin: 0 }}>
                    {lockedSession.title}
                  </h3>
                  <p style={{ fontSize: 15, color: 'var(--text)', margin: 0 }}>
                    <strong>Setup:</strong> {lockedSession.equipmentNote}. {lockedSession.summary}
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 18,
                      display: 'grid',
                      gap: 7,
                      fontSize: 14.5,
                      color: 'var(--muted)',
                    }}
                  >
                    {lockedSession.patternsCovered.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginTop: 4 }}>
                    <a href="#download-strength-plan" className="btn-primary">
                      Unlock Full {`Workout ${lockedSession.id}`} &amp; Printable PDF
                    </a>
                    <span style={{ fontSize: 13.5, color: 'var(--sage)', fontWeight: 600 }}>
                      {lockedSession.pdfPages}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="res-gated-card">
                  <span className="res-gated-badge">
                    <Lock size={14} aria-hidden="true" />
                    Page 3 of Printable 4-Page PDF
                  </span>
                  <h3 className="res-h3" style={{ margin: 0 }}>
                    Weeks 3–4 Upgrades Across All Three Workouts (Plus Progression Matrix)
                  </h3>
                  <p style={{ fontSize: 15, color: 'var(--text)', margin: 0 }}>
                    Once Workouts A, B, and C feel steady in Weeks 1–2, Page 3 of the PDF maps out
                    clean movement upgrades using lower leverage, 3-second controlled lowering tempo,
                    and household resistance—without guessing set counts or rest breaks.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--dark2)' }}>
                      <CheckCircle2 size={16} color="#1E4D3B" aria-hidden="true" />
                      All 18 Upgraded Movements (Workouts A, B &amp; C)
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--dark2)' }}>
                      <CheckCircle2 size={16} color="#1E4D3B" aria-hidden="true" />
                      Exact Tempo, Rest Windows &amp; Effort Scale
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--dark2)' }}>
                      <CheckCircle2 size={16} color="#1E4D3B" aria-hidden="true" />
                      Page 4 Printable Monthly Checkboxes
                    </span>
                  </div>
                  <div>
                    <a href="#download-strength-plan" className="btn-primary">
                      Unlock Complete Weeks 3–4 Plan Free
                    </a>
                  </div>
                </div>
              )}

              <div
                style={{
                  marginTop: 20,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text)' }}>
                  Want the full printable 4-page layout with Workouts A, B, and C side-by-side plus
                  progress checkboxes?
                </span>
                <a href="#download-strength-plan" className="btn-primary">
                  Open Printable 4-Page PDF
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Progression & Recovery Education */}
      <section className="res-section res-section--cream" id="progression-recovery" aria-labelledby="prog-heading">
        <div className="res-container res-prose">
          <ScrollReveal>
            <p className="res-eyebrow">ACSM &amp; Research-Grounded Progression</p>
            <h2 id="prog-heading" className="res-h2">
              How Beginners Progress Without Heavy Weights—Plus Smart Recovery
            </h2>
            <p className="res-lead">
              You do not need endlessly heavier dumbbells to grow stronger during your first month.
              Progressive overload at home works smoothly through extra repetitions, adding a third set,
              lowering leverage from wall to chair to mat, or slowing down lowering tempo to three seconds.
            </p>

            <div className="res-cards-3" style={{ marginBottom: 28 }}>
              {PROGRESSION_PILLARS.map((item) => (
                <article key={item.phase} className="res-card">
                  <p className="res-eyebrow" style={{ marginBottom: 8 }}>
                    {item.phase}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>

            <h3>Rest Days, Sleep, Soreness &amp; What To Do When You Miss a Session</h3>
            <p>
              Strength gains happen while you rest—not while breathless during sets. Leaving at least one
              recovery day between sessions allows connective tissues and muscle fibres to recover smoothly.
              Mild stiffness for 24 to 48 hours after new movements is normal; sharp or pinching joint pain
              is always a signal to stop or choose an easier height. Pair three strength sessions weekly with
              20–30 minutes of comfortable outdoor or terrace walking, steady hydration, regular 7–8 hours of
              sleep, and balanced home meals—with a zero-guilt rule: if work or family commitments pull you
              away for a day or three, <strong>restart calmly at the next scheduled workout, never wait until
              next Monday.</strong>
            </p>
            <p>
              Looking for hands-on guidance pairing strength work with everyday Indian nutrition? Compare
              1-on-1 coaching packages on our{' '}
              <a href="/pricing/" className="res-inline-link">
                Monthly Coaching Plans page
              </a>{' '}
              or read{' '}
              <a href="/services/personal-fitness-trainer/" className="res-inline-link">
                1-on-1 Personal Fitness Trainer details
              </a>
              .
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
