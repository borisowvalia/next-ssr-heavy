# next-ssr-heavy

Heavy enterprise-like Next.js fixture for Layero SSR benchmarking.

Models a real-world e-commerce / dashboard / CMS application:

- **Large bundle**: MUI + icons + recharts + react-markdown + framer-motion +
  i18next + axios + zod + yup + lodash + sharp + many small deps
- **Heavy SSR render**: home page renders 300 MUI cards in a grid;
  docs page renders ~50 KB markdown via react-markdown;
  chart page hydrates recharts SVG components.

Routes:
- `/` — marketplace grid (300 products, MUI Cards)
- `/chart` — recharts dashboard (100-point line + 30-bar bar chart)
- `/docs` — react-markdown rendering 50KB of MD
- `/api/health` — liveness
