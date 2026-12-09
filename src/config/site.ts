export const siteConfig = {
  name: "MathSpace",
  tagline: "Interactive mathematics learning and visualization.",
  description:
    "MathSpace makes mathematics easier to understand through interactive tools, accurate calculations, visual learning, and structured exploration.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  philosophy: [
    {
      title: "Mathematics first",
      description:
        "Deterministic symbolic and numerical engines form the foundation; assistance remains optional.",
    },
    {
      title: "Accurate calculations",
      description:
        "Powered by verified mathematical libraries for exact arithmetic, symbolic algebra, and calculus.",
    },
    {
      title: "Visual learning",
      description:
        "Interactive 2D plots, geometric constructions, and 3D surfaces clarify concepts beyond walls of text.",
    },
    {
      title: "Fast and accessible",
      description:
        "Lightweight server-first architecture built for responsive desktop and mobile study.",
    },
  ],
  navigation: [
    { label: "Modules", href: "/#modules" },
    { label: "Architecture", href: "/#architecture" },
    { label: "Workspace", href: "/modules/personal-workspace" },
  ],
} as const;
