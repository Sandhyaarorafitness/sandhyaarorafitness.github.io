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

export interface WeekProgressionRow {
  week: string;
  focus: string;
  volumeAndRest: string;
  effortRir: string;
  howToProgress: string;
}

export interface StrengthFaqItem {
  question: string;
  answer: string;
}

export const STRENGTH_PDF_URL =
  '/assets/downloads/free-4-week-strength-training-starter-plan-indian-women.pdf';
export const STRENGTH_RESOURCE_SLUG = 'free-strength-training-plan-indian-women';

export const PDF_SPREAD_PAGES = [
  {
    page: 1,
    label: 'Page 1: Welcome, Safety & Warm-Up',
    caption: 'Coach welcome, 3-day schedule, home equipment setup, health screening, and warm-up routine.',
    src: '/assets/images/resources/strength-plan-page-1.webp',
    alt: 'Page 1 of Free 4-Week Strength Training Starter Plan showing Coach Sandhya welcome, safety check, and warm-up',
  },
  {
    page: 2,
    label: 'Page 2: Weeks 1–2 Foundation',
    caption: 'Workouts A, B, and C covering all 6 movement patterns with plain form cues plus easier/harder variants.',
    src: '/assets/images/resources/strength-plan-page-2.webp',
    alt: 'Page 2 of Free 4-Week Strength Training Starter Plan listing Workouts A, B, and C for Weeks 1 and 2',
  },
  {
    page: 3,
    label: 'Page 3: Weeks 3–4 Progressions',
    caption: 'Week-by-week progression blueprint table plus upgraded Workouts A, B, and C using tempo and leverage.',
    src: '/assets/images/resources/strength-plan-page-3.webp',
    alt: 'Page 3 of Free 4-Week Strength Training Starter Plan showing 4-week progression matrix and upgraded exercises',
  },
  {
    page: 4,
    label: 'Page 4: Tracker & Recovery Guide',
    caption: 'Printable 4-week non-scale workout checkboxes, sleep/energy log, recovery rules, and verified references.',
    src: '/assets/images/resources/strength-plan-page-4.webp',
    alt: 'Page 4 of Free 4-Week Strength Training Starter Plan with printable non-scale progress tracker and references',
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
    move: 'Standing Hip Circles',
    duration: '6 each way',
    cue: 'Hold the chair back lightly if helpful and trace smooth circles with the pelvis to lubricate hip joints.',
  },
  {
    move: 'Slow Half-Squat (or Chair Tap)',
    duration: '8 controlled reps',
    cue: 'Place feet hip-width apart, reach hips calmly back toward the chair seat, and stand tall.',
  },
  {
    move: 'Floor Glute Bridge Prep',
    duration: '8 smooth reps',
    cue: 'Lie with knees bent on mat, press heels down gently, and squeeze glutes without arching your lower back.',
  },
];

export const WORKOUT_SESSIONS: WorkoutSession[] = [
  {
    id: 'A',
    title: 'Workout A — Full-Body Everyday Foundation',
    equipmentNote: 'Mat / blanket, sturdy dining chair, wall, optional 1 L bottle or towel/band',
    summary:
      'Builds comfort sitting, standing, pushing against stable surfaces, hinging cleanly, and keeping the core calm—mirroring movements women use daily while lifting groceries or rising from floor seating.',
    exercises: [
      {
        pattern: 'Squat',
        exercise: 'Chair Squat (Sit-to-Stand)',
        wks12: 'W1: 2×8–10 · W2: 3×10',
        wks34Upgrade: 'Goblet Squat (No Chair Touch)',
        wks34Target: '3×10–12 (3-sec lower)',
        formCue: 'Reach hips gently back to tap the chair without plopping; stand pushing evenly through whole feet.',
        easier: 'Stack a firm cushion on the seat',
        harder: 'Hold 1 L water bottle or loaded bag at chest',
      },
      {
        pattern: 'Push',
        exercise: 'Wall or Kitchen-Counter Push-Up',
        wks12: 'W1: 2×8–10 · W2: 3×10',
        wks34Upgrade: 'Sofa or Dining-Chair Incline Push-Up',
        wks34Target: '3×8–12',
        formCue: 'Move body as one straight line from head to heels with elbows angled comfortably ~45 degrees back.',
        easier: 'Stand slightly closer to the wall',
        harder: 'Lower hands to kitchen counter or sturdy sofa edge',
      },
      {
        pattern: 'Hinge',
        exercise: 'Hip Hinge to Wall',
        wks12: 'W1: 2×10 · W2: 3×12',
        wks34Upgrade: 'Romanian Hinge (3-Sec Lowering)',
        wks34Target: '3×12–14',
        formCue: 'Keep knees soft and slide palms lightly down thighs while pushing hips straight backward toward the wall.',
        easier: 'Bodyweight hands-on-hips shorter range',
        harder: 'Hold two filled 1 L water bottles or backpack',
      },
      {
        pattern: 'Pull',
        exercise: 'Seated Band or Towel Row',
        wks12: 'W1: 2×10 · W2: 3×12',
        wks34Upgrade: 'Bent-Over Two-Hand Backpack Row',
        wks34Target: '3×12 (1-sec top pause)',
        formCue: 'Sit tall and pull elbows calmly past your ribs, gently drawing shoulder blades down and inward.',
        easier: 'Light tension on a cotton dupatta or towel',
        harder: 'Use a stronger resistance band or loaded backpack',
      },
      {
        pattern: 'Lunge',
        exercise: 'Supported Split Squat',
        wks12: 'W1: 2×6–8 · W2: 3×8 (ea)',
        wks34Upgrade: 'Controlled Reverse Lunge',
        wks34Target: '3×8–10 / leg',
        formCue: 'Step one foot back, keep torso upright, and bend knees gently 5–8 cm holding chair back lightly.',
        easier: 'Hold a comfortable 15-second split stance',
        harder: 'Practice full reverse lunges without hand support',
      },
      {
        pattern: 'Core',
        exercise: 'Dead Bug Heel Taps',
        wks12: 'W1: 2×6 · W2: 3×8 (side)',
        wks34Upgrade: 'Dead Bug Extended Leg Glide',
        wks34Target: '3×8–10 / side',
        formCue: 'On your back with knees bent, tap one heel lightly to mat without letting lower back lift away.',
        easier: 'Keep knees bent and tap closer to hips',
        harder: 'Slide one straight leg forward cleanly with opposite arm',
      },
    ],
  },
  {
    id: 'B',
    title: 'Workout B — Hip Strength, Posture & Balance',
    equipmentNote: 'Mat / blanket, bottom stair step or stable chair, water bottles or loaded backpack',
    summary:
      'Focuses on glutes, upper back posture for women working long laptop or kitchen hours, single-leg balance for knees and ankles, and comfortable overhead reach.',
    exercises: [
      {
        pattern: 'Hinge',
        exercise: 'Floor Glute Bridge (Setu Bandha Strength)',
        wks12: 'W1: 2×10 · W2: 3×12',
        wks34Upgrade: 'Marching Glute Bridge Hold',
        wks34Target: '3×10 / leg',
        formCue: 'Press heels evenly into the mat and lift hips until knees, hips, and shoulders form a calm straight slope.',
        easier: 'Lift slightly lower with a 1-second pause',
        harder: 'Rest loaded backpack softly over hip crease',
      },
      {
        pattern: 'Lunge',
        exercise: 'Low Step-Up (or Tempo Squat)',
        wks12: 'W1: 2×8 · W2: 3×10 (ea)',
        wks34Upgrade: 'Weighted Step-Up (3-Sec Lower)',
        wks34Target: '3×10 / leg',
        formCue: 'Place whole foot firmly on bottom step and push down through that foot without vaulting off back toes.',
        easier: 'Touch stair railing or wall lightly for balance',
        harder: 'Carry 1 L water bottles at sides and step down slowly',
      },
      {
        pattern: 'Push',
        exercise: 'Standing Overhead Bottle Press',
        wks12: 'W1: 2×8–10 · W2: 3×12',
        wks34Upgrade: 'Loaded Backpack or Bottle Overhead Press',
        wks34Target: '3×12',
        formCue: 'Keep ribs stacked evenly over hips and press hands overhead smoothly without shrugging ears.',
        easier: 'Seated overhead press with light hands or empty bottles',
        harder: 'Use fuller water bottles or pause 1 second overhead',
      },
      {
        pattern: 'Pull',
        exercise: '1-Arm Chair-Supported Row',
        wks12: 'W1: 2×10 · W2: 3×12 (ea)',
        wks34Upgrade: '1-Arm Backpack Row (Top Squeeze)',
        wks34Target: '3×12 / arm',
        formCue: 'Brace non-working palm firmly onto chair seat, keep neck long, and draw bottle smoothly toward pocket.',
        easier: 'Use a half-filled 0.5 L bottle',
        harder: 'Load 2–3 books inside a sturdy backpack',
      },
      {
        pattern: 'Squat',
        exercise: 'Slow 3-Second Bodyweight Squat',
        wks12: 'W1: 2×8 · W2: 3×10',
        wks34Upgrade: '2-Second Bottom Pause Squat',
        wks34Target: '3×10',
        formCue: 'Count 1-2-3 while bending knees and hips smoothly; keep knees pointing naturally along middle toes.',
        easier: 'Keep dining chair right behind hips as a target',
        harder: 'Pause 2 steady seconds cleanly near bottom before rising',
      },
      {
        pattern: 'Core',
        exercise: 'Incline Forearm Plank',
        wks12: 'W1: 2×20s · W2: 3×25s',
        wks34Upgrade: 'Mat Knee Forearm Plank (or Toes)',
        wks34Target: '3×30–40 s',
        formCue: 'Rest forearms cleanly on counter or sofa arm, brace tummy softly as if zipping tight jeans, breathe naturally.',
        easier: 'Stand slightly upright against a sturdy wall',
        harder: 'Transition smoothly onto folded mat on knees or toes',
      },
    ],
  },
  {
    id: 'C',
    title: 'Workout C — Lower-Body Mobility, Back & Stability',
    equipmentNote: 'Mat / folded blanket, sturdy chair, light 0.5–1 L bottles or resistance band',
    summary:
      'Challenges sideways hip stability, horizontal chest pressing with safe shoulder angles, postural back muscles, and coordinated anti-rotation core endurance.',
    exercises: [
      {
        pattern: 'Squat',
        exercise: 'Wide-Stance Sumo Squat',
        wks12: 'W1: 2×10 · W2: 3×12',
        wks34Upgrade: 'Pause Sumo Squat (Backpack Hold)',
        wks34Target: '3×12–15',
        formCue: 'Step wider than shoulder-width with toes comfortably turned out; sit straight down smoothly.',
        easier: 'Perform comfortable half-depth holding chair back',
        harder: 'Hold backpack strap vertically between thighs',
      },
      {
        pattern: 'Push',
        exercise: 'Mat Floor Press (Bottles / Arms)',
        wks12: 'W1: 2×10 · W2: 3×12',
        wks34Upgrade: 'Slow-Lowering Floor Press',
        wks34Target: '3×12–15 (3-sec lower)',
        formCue: 'Lie on mat knees bent; lower upper arms softly at 45° until elbows touch mat, then press smoothly.',
        easier: 'Practice slow smooth press with zero weight',
        harder: 'Use loaded 1–1.5 L bottles with slow lowering',
      },
      {
        pattern: 'Hinge',
        exercise: 'Kickstand Single-Leg Hinge',
        wks12: 'W1: 2×8 · W2: 3×10 (ea)',
        wks34Upgrade: 'Weighted Kickstand Hinge',
        wks34Target: '3×10 / leg',
        formCue: 'Set one back toe lightly beside front heel like a kickstand; push hips backward feeling front-leg support.',
        easier: 'Perform standard two-foot hip hinge',
        harder: 'Hold water bottles beside front shin',
      },
      {
        pattern: 'Pull',
        exercise: 'Y–T–W Mid-Back Shoulder Squeeze',
        wks12: 'W1: 2×8 · W2: 3×10',
        wks34Upgrade: 'Standing Bent-Over Y–T–W (0.5 L Bottles)',
        wks34Target: '3×10',
        formCue: 'Tilt chest slightly forward cleanly and float arms smoothly with thumbs lifted away from ears.',
        easier: 'Sit upright on chair squeezing shoulder blades gently',
        harder: 'Hold two small 0.5 L bottles during lifts',
      },
      {
        pattern: 'Lunge',
        exercise: 'Lateral Side-Step Squat',
        wks12: 'W1: 2×8 · W2: 3×10 (side)',
        wks34Upgrade: 'Weighted Side-Step Squat',
        wks34Target: '3×10 / side',
        formCue: 'Take a smooth sideways step, sit hip calmly toward heel while keeping trailing inner leg long.',
        easier: 'Use a smaller shallow side step',
        harder: 'Hold water bottle securely at chest height',
      },
      {
        pattern: 'Core',
        exercise: 'Bird-Dog (Chakravakasana Opposite Reach)',
        wks12: 'W1: 2×6 · W2: 3×8 (side)',
        wks34Upgrade: 'Bird-Dog With 2-Breath Hold',
        wks34Target: '3×8 / side',
        formCue: 'Push opposite heel back horizontally (not upward) while lifting opposite thumb steady and long.',
        easier: 'Slide toe along mat rather than lifting high',
        harder: 'Pause two complete slow nasal breaths on each reach',
      },
    ],
  },
];

export const PROGRESSION_TABLE: WeekProgressionRow[] = [
  {
    week: 'Week 1',
    focus: 'Learn the 6 core patterns cleanly',
    volumeAndRest: '2 sets · 60 s rest',
    effortRir: '6 / 10 (3–4 good reps left)',
    howToProgress: 'Use bodyweight + chair/wall assistance; focus completely on posture, breathing, and steady tempo.',
  },
  {
    week: 'Week 2',
    focus: 'Build confidence & session volume',
    volumeAndRest: '3 sets · 60 s rest',
    effortRir: '6.5–7 / 10 (3 reps left)',
    howToProgress: 'Step up from 2 sets to 3 sets (or aim for top end of rep target) keeping smooth speed.',
  },
  {
    week: 'Week 3',
    focus: 'Upgrade leverage, tempo, or load',
    volumeAndRest: '3 sets · 60–75 s rest',
    effortRir: '7–8 / 10 (2–3 reps left)',
    howToProgress: 'Move push-ups lower, slow lowering to 3 full seconds, or add filled water bottles / loaded backpack.',
  },
  {
    week: 'Week 4',
    focus: 'Consolidate mechanics smoothly',
    volumeAndRest: '3 sets · 60–75 s rest',
    effortRir: '7 / 10 (2–3 reps left)',
    howToProgress: 'Maintain Week 3 load/variation with crisper technique before moving to a fresh 4-week block or dumbbells.',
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
