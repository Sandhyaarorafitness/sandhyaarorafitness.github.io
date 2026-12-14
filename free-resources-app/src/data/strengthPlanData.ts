export interface WarmupStep {
  move: string;
  duration: string;
  cue: string;
}

export interface ExerciseRow {
  pattern: 'Squat' | 'Push' | 'Hinge' | 'Pull' | 'Lunge' | 'Core';
  exercise: string;
  wks12: string;
  wks34Upgrade: string;
  wks34Target: string;
  formCue: string;
  easier: string;
  harder: string;
}

export interface WorkoutSession {
  id: 'A' | 'B' | 'C';
  title: string;
  equipmentNote: string;
  summary: string;
  exercises: ExerciseRow[];
}

export interface EquipmentSubstitution {
  householdItem: string;
  roleInPlan: string;
  bodyweightFallback: string;
}

export interface StrengthFaqItem {
  question: string;
  answer: string;
}

export interface LockedWorkoutPreview {
  id: 'B' | 'C';
  title: string;
  equipmentNote: string;
  summary: string;
  patternsCovered: string[];
  pdfPages: string;
}

export interface ProgressionPillar {
  phase: string;
  title: string;
  detail: string;
}

export const STRENGTH_PDF_URL =
  '/assets/downloads/free-4-week-strength-training-starter-plan-indian-women.pdf';
export const STRENGTH_RESOURCE_SLUG = 'free-strength-training-plan-indian-women';

export const WORKOUT_A_SAMPLE_ROWS: ExerciseRow[] = [
  {
    pattern: 'Squat',
    exercise: 'Chair Squat (Sit-to-Stand)',
    wks12: 'W1: 2×8–10 · W2: 3×10',
    wks34Upgrade: 'Inside PDF Page 3',
    wks34Target: 'Unlocked in PDF',
    formCue: 'Reach hips gently back to tap the chair without plopping; stand pushing evenly through whole feet.',
    easier: 'Stack a firm cushion on the seat',
    harder: 'Hold 1 L water bottle or loaded bag at chest',
  },
  {
    pattern: 'Push',
    exercise: 'Wall or Kitchen-Counter Push-Up',
    wks12: 'W1: 2×8–10 · W2: 3×10',
    wks34Upgrade: 'Inside PDF Page 3',
    wks34Target: 'Unlocked in PDF',
    formCue: 'Move body as one straight line from head to heels with elbows angled comfortably ~45 degrees back.',
    easier: 'Stand slightly closer to the wall',
    harder: 'Lower hands to kitchen counter or sturdy sofa edge',
  },
  {
    pattern: 'Hinge',
    exercise: 'Hip Hinge to Wall',
    wks12: 'W1: 2×10 · W2: 3×12',
    wks34Upgrade: 'Inside PDF Page 3',
    wks34Target: 'Unlocked in PDF',
    formCue: 'Keep knees soft and slide palms lightly down thighs while pushing hips straight backward toward the wall.',
    easier: 'Bodyweight hands-on-hips shorter range',
    harder: 'Hold two filled 1 L water bottles or backpack',
  },
  {
    pattern: 'Pull',
    exercise: 'Seated Band or Towel Row',
    wks12: 'W1: 2×10 · W2: 3×12',
    wks34Upgrade: 'Inside PDF Page 3',
    wks34Target: 'Unlocked in PDF',
    formCue: 'Sit tall and pull elbows calmly past your ribs, gently drawing shoulder blades down and inward.',
    easier: 'Light tension on a cotton dupatta or towel',
    harder: 'Use a stronger resistance band or loaded backpack',
  },
  {
    pattern: 'Lunge',
    exercise: 'Supported Split Squat',
    wks12: 'W1: 2×6–8 · W2: 3×8 (ea)',
    wks34Upgrade: 'Inside PDF Page 3',
    wks34Target: 'Unlocked in PDF',
    formCue: 'Step one foot back, keep torso upright, and bend knees gently 5–8 cm holding chair back lightly.',
    easier: 'Hold a comfortable 15-second split stance',
    harder: 'Practice reverse lunges without hand support',
  },
  {
    pattern: 'Core',
    exercise: 'Dead Bug Heel Taps',
    wks12: 'W1: 2×6 · W2: 3×8 (side)',
    wks34Upgrade: 'Inside PDF Page 3',
    wks34Target: 'Unlocked in PDF',
    formCue: 'On your back with knees bent, tap one heel lightly to mat without letting lower back lift away.',
    easier: 'Keep knees bent and tap closer to hips',
    harder: 'Slide one straight leg forward cleanly with opposite arm',
  },
];

export const LOCKED_WORKOUT_PREVIEWS: LockedWorkoutPreview[] = [
  {
    id: 'B',
    title: 'Workout B — Hip Strength, Posture & Single-Leg Balance',
    equipmentNote: 'Mat / blanket, bottom stair step or stable chair, water bottles or loaded backpack',
    summary:
      'Focuses on glute strength, upper-back alignment for long laptop or kitchen hours, controlled step-up balance for knees and ankles, and comfortable overhead reach.',
    patternsCovered: [
      'Glute Bridge variation & hip progression',
      'Low stair/step stability & controlled lowering',
      'Overhead bottle or light-load pressing',
      '1-arm chair-supported back row',
      'Slow 3-second tempo squats + incline plank',
    ],
    pdfPages: 'Included in full on Pages 2–3 of the downloadable PDF',
  },
  {
    id: 'C',
    title: 'Workout C — Lower-Body Mobility, Upper Back & Core Control',
    equipmentNote: 'Mat / folded blanket, sturdy chair, light 0.5–1 L bottles or cotton towel/band',
    summary:
      'Challenges sideways hip stability, comfortable pressing angles from the mat, postural mid-back endurance, and calm anti-rotation core stability.',
    patternsCovered: [
      'Wide-stance squat pattern & depth cues',
      'Gentle shoulder-safe mat pressing work',
      'Single-leg kickstand hip hinge mechanics',
      'Postural Y–T–W mid-back activation',
      'Lateral step control & Bird-Dog core reach',
    ],
    pdfPages: 'Included in full on Pages 2–3 of the downloadable PDF',
  },
];

export const PROGRESSION_PILLARS: ProgressionPillar[] = [
  {
    phase: 'Weeks 1–2 · Rhythm & Form',
    title: 'Start Light, Build Confidence & Consistency',
    detail:
      'Begin with calm sets, chair or wall leverage support, and 3+ clean repetitions left in reserve (~6–7/10 effort) so joints adapt comfortably while posture habits click into place.',
  },
  {
    phase: 'Week 3 · Controlled Overload',
    title: 'Progress Leverage, Tempo & Light Home Resistance',
    detail:
      'Instead of abrupt weight jumps, Week 3 inside the PDF upgrades incline height, introduces slow 3-second lowering control, or adds 1 L water bottles / a filled backpack.',
  },
  {
    phase: 'Week 4 · Consolidate & Track',
    title: 'Lock In Clean Technique & Non-Scale Habit Wins',
    detail:
      'Week 4 consolidates movement quality alongside Page 4’s printable tracker covering workouts completed, sleep, daily energy, and practical “what next” steps.',
  },
];

export const WARMUP_MOVES: WarmupStep[] = [
  {
    move: 'Easy March on the Spot',
    duration: '60 seconds',
    cue: 'Swing arms comfortably beside ribs, breathe steadily through your nose, and warm up ankles and hips.',
  },
  {
    move: 'Shoulder Rolls & Arm Circles',
    duration: '10 forward + 10 back',
    cue: 'Roll shoulders gently away from ears to ease desk or kitchen stiffness without shrugging upward.',
  },
  {
    move: 'Cat–Cow (Marjaryasana Flow)',
    duration: '6–8 slow breaths',
    cue: 'On hands and knees (or hands resting on a chair), exhale to round the spine gently and inhale to lengthen forward.',
  },
  {
    move: 'Standing Hip Circles & Chair Prep',
    duration: '6–8 smooth reps',
    cue: 'Trace controlled circles with hips and finish with calm slow half-squats toward the chair before loading.',
  },
];

export const EQUIPMENT_SWAPS: EquipmentSubstitution[] = [
  {
    householdItem: 'Exercise Mat or Folded Dari / Blanket',
    roleInPlan: 'Padded cushion for Glute Bridges, Dead Bugs, Bird-Dogs, and Mat Floor Press',
    bodyweightFallback: 'Fold a soft cotton bedsheet or yoga rug on carpet or firm mat',
  },
  {
    householdItem: 'Sturdy Dining Chair or Sofa Edge',
    roleInPlan: 'Depth marker for Chair Squats, incline surface for Push-Ups, and balance brace for Rows/Lunges',
    bodyweightFallback: 'Kitchen countertop (high incline) or staircase second step',
  },
  {
    householdItem: 'Two 1 L Water Bottles or Filled Backpack',
    roleInPlan: 'Adjustable resistance for Goblet Squats, Hinges, Presses, Rows, and Step-Ups',
    bodyweightFallback: 'Perform slow 3-second lowering tempo and 1–2 second bottom pauses completely bodyweight',
  },
  {
    householdItem: 'Light Resistance Band or Cotton Dupatta / Towel',
    roleInPlan: 'Constant tension for Seated Rows and back posture drills',
    bodyweightFallback: 'Perform floor or bent-over Y–T–W scapular squeezes with open hands',
  },
];

export const STRENGTH_FAQS: StrengthFaqItem[] = [
  {
    question: 'Do I need dumbbells or gym equipment to follow this 4-week plan?',
    answer:
      'No. Every movement across Workouts A, B, and C works safely with household items—a mat or folded blanket, dining chair, wall space, optional 1 L water bottles, or a backpack holding books—and includes a complete bodyweight-only option so you can train smoothly even in a small bedroom.',
  },
  {
    question: 'What if I am a complete beginner or restarting strength training after years off?',
    answer:
      'Weeks 1 and 2 start deliberately at two sets per movement with chair or wall support and an easy-to-moderate effort (leaving 3+ clean repetitions in reserve). You are encouraged to build smooth movement comfort first rather than chasing soreness or exhaustion.',
  },
  {
    question: 'Can I shift workout days when family or work schedules change?',
    answer:
      'Yes. Any non-consecutive 3-day split (such as Monday/Wednesday/Friday, Tuesday/Thursday/Saturday, or Wednesday/Friday/Sunday) works well. Leaving at least 48 hours between full-body workouts lets muscles and joints recover cleanly. If life interrupts, restart calmly at the next scheduled session.',
  },
  {
    question: 'Should I check with a healthcare provider before beginning?',
    answer:
      'Yes—check with your doctor or physiotherapist beforehand if you are pregnant or recently postpartum, managing heart or blood-pressure conditions, diabetes, osteoporosis, joint, spine or pelvic-floor concerns, recovering from recent injury or surgery, or feeling unsure.',
  },
  {
    question: 'How is working with an online personal trainer for women different from this free starter PDF?',
    answer:
      'A starter guide gives you structure and core movement familiarity, whereas partnering with an online personal trainer for women adds real-time video posture checks, bespoke adjustments around fatigue or travel, Indian meal guidance, and direct accountability across months.',
  },
  {
    question: 'How do I get the printable 4-page PDF tracker and workout plan?',
    answer:
      'Fill in your name, email, and primary starter goal in the form on this page. As soon as your details save, the complete 4-page fixed A4 PDF opens directly in your browser with an immediate button to save or print.',
  },
];
