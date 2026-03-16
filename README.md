# DevHub

A multi-page React application built to teach manual deployment before introducing Docker. Students learn how a real React app is structured, built, and deployed to a Linux server.

---

## Project Structure

```
devhub/
├── index.html              # App entry point (Vite uses this)
├── vite.config.js          # Vite configuration (port, plugins)
├── package.json            # Dependencies and scripts
└── src/
    ├── main.jsx            # Mounts the React app into index.html
    ├── App.jsx             # Router setup — all routes live here
    ├── index.css           # Global styles and CSS variables (design tokens)
    ├── data.js             # All app content (articles, team, stats)
    ├── components/
    │   ├── Navbar.jsx      # Fixed navigation with active link highlighting
    │   ├── Navbar.css
    │   ├── ArticleCard.jsx # Reusable card component used on Home and Articles
    │   ├── ArticleCard.css
    │   ├── Footer.jsx
    │   └── Footer.css
    └── pages/
        ├── Home.jsx            # Landing page — hero, stats, featured articles
        ├── Home.css
        ├── Articles.jsx        # Full article list with category filter
        ├── Articles.css
        ├── ArticleDetail.jsx   # Single article view — uses useParams to read URL
        ├── ArticleDetail.css
        ├── Team.jsx            # Team members rendered from data.js
        ├── Team.css
        ├── Contact.jsx         # Controlled form with validation and success state
        ├── Contact.css
        ├── NotFound.jsx        # 404 catch-all page
        └── NotFound.css
```

---

## Pages & Routes

| Route | Component | Description |
|---|---|---|
| `/` | `Home` | Hero section, stats strip, featured articles, CTA banner |
| `/articles` | `Articles` | All articles with live category filtering |
| `/articles/:id` | `ArticleDetail` | Dynamic route — reads `id` from URL via `useParams` |
| `/team` | `Team` | Team cards driven by `data.js` |
| `/contact` | `Contact` | Form with client-side validation and success state |
| `*` | `NotFound` | Catch-all 404 page |

---

## Key Concepts Demonstrated

### Routing (`App.jsx`)
React Router v6 handles all navigation. `<BrowserRouter>` wraps the app, `<Routes>` holds all route definitions, and `<Route>` maps paths to page components. The `*` path catches anything that doesn't match.

### Dynamic Routes (`ArticleDetail.jsx`)
The `/articles/:id` route uses a URL parameter. Inside the component, `useParams()` reads the `:id` segment from the URL and uses it to look up the matching article from `data.js`.

### Controlled Forms (`Contact.jsx`)
The contact form uses React's `useState` to track field values, validation errors, and submission status. Every keystroke updates state via `onChange`, and submission triggers validation before showing a success screen.

### Data Layer (`data.js`)
All content — articles, team members, stats — lives in `src/data.js` as plain JavaScript arrays. This simulates what a real API response would look like and makes it easy to replace with a `fetch()` call later.

### Component Reuse (`ArticleCard.jsx`)
`ArticleCard` is a single component used in two places: the Home page (featured articles) and the Articles page (full list). It receives an `article` object as a prop.

---

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm v8 or higher

### Install and Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

This generates a `dist/` folder containing static files — HTML, CSS, and JavaScript. This is what you deploy to a server.

### Preview the Production Build Locally

```bash
npm run preview
```

---
## Customising Content

All content is in `src/data.js`. To add a new article:

```js
{
  id: 7,
  title: "Your Article Title",
  subtitle: "A short subtitle",
  excerpt: "A one-paragraph summary shown on the card.",
  author: "Your Name",
  category: "JavaScript",   // must match an existing category or a new one is created automatically
  date: "Apr 1, 2025",
  readTime: "5 min",
  featured: false,           // set to true to show on the Home page
  color: "#E07A5F",          // accent colour for the card's top bar
}
```

To add full article body content, add an entry to the `bodies` object in `src/pages/ArticleDetail.jsx` using the article's `id` as the key.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| React Router v6 | Client-side routing |
| Vite | Dev server and build tool |
| Plain CSS | Styling — no framework, intentional for learning |