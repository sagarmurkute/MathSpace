import type { MathModuleDefinition, ModuleCategory } from "@/types/module";

export const MODULE_CATEGORIES: ReadonlyArray<{
  id: ModuleCategory;
  label: string;
  description: string;
}> = [
  {
    id: "computation",
    label: "Symbolic & Numerical",
    description: "Exact algebra, calculus, linear systems, and statistical analysis.",
  },
  {
    id: "visualization",
    label: "Interactive Visualization",
    description:
      "2D graphing, planar geometry, trigonometry, 3D spatial surfaces, and auditory/voice math interfaces.",
  },
  {
    id: "learning",
    label: "Curriculum & Mastery",
    description: "Structured lessons, guided proofs, and adaptive practice sets.",
  },
  {
    id: "workspace",
    label: "Personal Workspace",
    description: "Saved notebooks, expressions, and study history synced to your account.",
  },
] as const;

export const MATH_MODULES: readonly MathModuleDefinition[] = [
  {
    id: "graphing-calculator",
    slug: "graphing-calculator",
    order: 1,
    title: "Graphing Calculator",
    shortTitle: "Graphing",
    category: "visualization",
    status: "scaffolded",
    summary:
      "Plot explicit, implicit, parametric, and polar equations with interactive trace, roots, and intersection inspection.",
    capabilities: [
      "Multi-expression 2D Cartesian and polar plotting",
      "Parameter sliders and real-time curve updates",
      "Root, extremum, and intersection inspection",
    ],
    engines: ["mathjs", "plotly", "katex"],
    featureDir: "src/features/graphing-calculator",
  },
  {
    id: "algebra-solver",
    slug: "algebra-solver",
    order: 2,
    title: "Algebra Solver",
    shortTitle: "Algebra",
    category: "computation",
    status: "scaffolded",
    summary:
      "Manipulate polynomials, simplify rational expressions, factor equations, and inspect step-aligned symbolic transformations.",
    capabilities: [
      "Symbolic simplification, expansion, and factoring",
      "Linear, quadratic, and system equation solving",
      "Formatted LaTeX mathematical output",
    ],
    engines: ["nerdamer", "mathjs", "katex"],
    featureDir: "src/features/algebra-solver",
  },
  {
    id: "calculus-lab",
    slug: "calculus-lab",
    order: 3,
    title: "Calculus Lab",
    shortTitle: "Calculus",
    category: "computation",
    status: "scaffolded",
    summary:
      "Explore limits, derivatives, tangent lines, Riemann sums, definite and indefinite integrals, and Taylor approximations.",
    capabilities: [
      "Symbolic differentiation and integration",
      "Interactive tangent line and secant slope views",
      "Area-under-curve and numerical convergence plots",
    ],
    engines: ["nerdamer", "mathjs", "plotly", "katex"],
    featureDir: "src/features/calculus-lab",
  },
  {
    id: "geometry-lab",
    slug: "geometry-lab",
    order: 4,
    title: "Geometry Lab",
    shortTitle: "Geometry",
    category: "visualization",
    status: "planned",
    summary:
      "Construct Euclidean figures, measure angles and invariants, and examine coordinate transformations visually.",
    capabilities: [
      "Interactive points, segments, circles, and polygons",
      "Live angle, distance, and area measurement",
      "Coordinate reflections, rotations, and dilations",
    ],
    engines: ["mathjs", "plotly", "katex"],
    featureDir: "src/features/geometry-lab",
  },
  {
    id: "trigonometry",
    slug: "trigonometry",
    order: 5,
    title: "Trigonometry",
    shortTitle: "Trigonometry",
    category: "visualization",
    status: "planned",
    summary:
      "Connect unit circle geometry directly to sinusoidal waveforms, phase shifts, and trigonometric identities.",
    capabilities: [
      "Synchronized unit circle and wave projections",
      "Amplitude, frequency, and phase shift controls",
      "Exact radian and degree special-angle values",
    ],
    engines: ["mathjs", "plotly", "katex"],
    featureDir: "src/features/trigonometry",
  },
  {
    id: "matrices-vectors",
    slug: "matrices-vectors",
    order: 6,
    title: "Matrices and Vectors",
    shortTitle: "Linear Algebra",
    category: "computation",
    status: "planned",
    summary:
      "Compute determinants, inverses, row reductions, eigenvalues, and visualize linear transformations on basis vectors.",
    capabilities: [
      "Matrix arithmetic, RREF, rank, and determinants",
      "Vector dot products, cross products, and projections",
      "2D and 3D linear transformation visualization",
    ],
    engines: ["mathjs", "plotly", "three", "katex"],
    featureDir: "src/features/matrices-vectors",
  },
  {
    id: "complex-numbers",
    slug: "complex-numbers",
    order: 7,
    title: "Complex Numbers",
    shortTitle: "Complex",
    category: "computation",
    status: "planned",
    summary:
      "Operate in rectangular and polar forms on the Argand plane, compute roots of unity, and inspect complex mappings.",
    capabilities: [
      "Rectangular and polar complex arithmetic",
      "Interactive Argand plane vector representation",
      "De Moivre powers and nth roots visualization",
    ],
    engines: ["mathjs", "plotly", "katex"],
    featureDir: "src/features/complex-numbers",
  },
  {
    id: "statistics-probability",
    slug: "statistics-probability",
    order: 8,
    title: "Statistics and Probability",
    shortTitle: "Statistics",
    category: "computation",
    status: "planned",
    summary:
      "Analyze datasets, probability distributions, confidence intervals, hypothesis tests, and linear regressions.",
    capabilities: [
      "Descriptive statistics, histograms, and box plots",
      "Normal, binomial, and Poisson distribution explorers",
      "Least-squares regression and residual inspection",
    ],
    engines: ["mathjs", "plotly", "katex"],
    featureDir: "src/features/statistics-probability",
  },
  {
    id: "3d-mathematics",
    slug: "3d-mathematics",
    order: 9,
    title: "3D Mathematics",
    shortTitle: "3D Math",
    category: "visualization",
    status: "planned",
    summary:
      "Inspect multivariable surfaces, level curves, gradient vectors, space curves, and solid geometry in real-time 3D.",
    capabilities: [
      "Interactive Three.js surface and parametric meshes",
      "Plane intersections, normals, and tangent planes",
      "Orbit, slice, and cross-section controls",
    ],
    engines: ["three", "mathjs", "katex"],
    featureDir: "src/features/three-d-math",
  },
  {
    id: "learning-courses",
    slug: "learning-courses",
    order: 10,
    title: "Learning and Courses",
    shortTitle: "Courses",
    category: "learning",
    status: "planned",
    summary:
      "Follow structured tracks from foundational algebra through multivariable calculus with embedded interactive checkpoints.",
    capabilities: [
      "Guided concept modules with live math embeds",
      "Progressive school-to-university curriculum paths",
      "Persistent completion tracking",
    ],
    engines: ["katex", "supabase"],
    featureDir: "src/features/learning-courses",
  },
  {
    id: "practice-quizzes",
    slug: "practice-quizzes",
    order: 11,
    title: "Practice and Quizzes",
    shortTitle: "Practice",
    category: "learning",
    status: "planned",
    summary:
      "Test understanding with verified symbolic answer checking, randomized problem sets, and conceptual feedback.",
    capabilities: [
      "Symbolic equivalence grading via math engines",
      "Topic-based problem sets across difficulty tiers",
      "Immediate diagnostic solution breakdowns",
    ],
    engines: ["nerdamer", "mathjs", "katex", "supabase"],
    featureDir: "src/features/practice-quizzes",
  },
  {
    id: "personal-workspace",
    slug: "personal-workspace",
    order: 12,
    title: "Personal Workspace",
    shortTitle: "Workspace",
    category: "workspace",
    status: "planned",
    summary:
      "Save graphs, symbolic derivations, problem sets, and study notes in an organized personal mathematics notebook.",
    capabilities: [
      "Authenticated cloud persistence with Supabase",
      "Saved module states and mathematical expressions",
      "Clean export and email study summaries",
    ],
    engines: ["supabase", "katex"],
    featureDir: "src/features/personal-workspace",
  },
  {
    id: "math-sound",
    slug: "math-sound",
    order: 13,
    title: "Math Sound",
    shortTitle: "Math Sound",
    category: "visualization",
    status: "scaffolded",
    summary:
      "Explore mathematical structures through audio synthesis and convert spoken mathematics into editable symbolic expressions.",
    capabilities: [
      "Equation to Sound synthesis via the browser Web Audio API",
      "Voice to Mathematics recognition via browser-native speech capture",
      "Editable confirmation flow integrated with Algebra Solver and Graphing Calculator",
    ],
    engines: ["web-audio", "web-speech", "mathjs", "katex"],
    featureDir: "src/features/math-sound",
    subtools: [
      {
        id: "equation-to-sound",
        title: "Equation to Sound",
        summary:
          "Map mathematical function values to sound parameters so learners can hear periodicity, asymptotes, roots, and growth patterns.",
        featureDir: "src/features/math-sound/equation-to-sound",
        engines: ["web-audio", "mathjs", "katex"],
        capabilities: [
          "Function evaluation mapped to pitch, frequency, duration, and volume",
          "Adjustable synthesis controls and playback transport",
          "Browser-native Web Audio API oscillator and gain scheduling",
        ],
      },
      {
        id: "voice-to-mathematics",
        title: "Voice to Mathematics",
        summary:
          "Recognize spoken mathematical phrases, normalize them into structured notation for confirmation and editing, and dispatch to core tools.",
        featureDir: "src/features/math-sound/voice-to-mathematics",
        engines: ["web-speech", "mathjs", "katex"],
        capabilities: [
          "Browser-native speech-to-math transcription without paid AI dependencies",
          "Confirmation preview with manual expression editing before submission",
          "Graceful error handling for unsupported browsers or unclear expressions",
        ],
        integratesWith: ["algebra-solver", "graphing-calculator"],
      },
    ],
  },
] as const;

export function getModuleBySlug(slug: string): MathModuleDefinition | undefined {
  return MATH_MODULES.find((moduleItem) => moduleItem.slug === slug);
}
