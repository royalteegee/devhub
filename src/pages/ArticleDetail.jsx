import { useParams, Link, useNavigate } from "react-router-dom";
import { articles, categoryColors } from "../data";
import "./ArticleDetail.css";

// Fake body content per article
const bodies = {
  1: `The Document Object Model (DOM) is the foundation of every interactive web page you've ever used. When a browser loads an HTML file, it doesn't display the raw markup — it parses it into a structured tree of objects that JavaScript can read and manipulate.

Think of it like this: your HTML is a recipe, and the DOM is the actual meal on the plate.

**How the browser builds the DOM**

1. The browser receives the HTML bytes over the network.
2. It tokenises those bytes into tags and attributes.
3. Those tokens become "nodes" — elements, text, comments.
4. Nodes are assembled into the tree structure called the DOM.

Every element you write — every \`<div>\`, \`<p>\`, \`<button>\` — becomes an object in that tree. The root is always \`document\`. Everything else is a child, grandchild, or deeper descendant.

**Why does this matter?**

Every time you call \`document.querySelector()\` or \`element.addEventListener()\`, you're reaching into this tree. React doesn't skip this — it works *with* the DOM, building a virtual copy and syncing changes efficiently.

Understanding the DOM means understanding why React does what it does.`,

  2: `Layout in CSS used to be painful. Floats, clearfixes, \`display: table\` hacks — the web has come a long way. Today we have two first-class layout tools: **Flexbox** and **Grid**.

**Flexbox** is one-dimensional. It arranges items along a single axis — either a row or a column. Use it for:
- Navigation bars
- Button groups
- Vertically centering content
- Any layout that flows in one direction

**CSS Grid** is two-dimensional. It works across both rows and columns simultaneously. Use it for:
- Full page layouts
- Card grids
- Anything that needs alignment in both directions at once

**The rule of thumb:**

If you're thinking about how items flow *in a line*, reach for Flexbox. If you're thinking about *rows and columns together*, reach for Grid.

The two aren't mutually exclusive — a Grid can contain Flex children and vice versa. Most real-world layouts use both.`,

  3: `JavaScript is single-threaded, which means it can only do one thing at a time. So how does it handle waiting for a network response without freezing the whole browser?

The answer: the **event loop** and asynchronous patterns.

**Callbacks (the old way)**

The earliest approach was passing a function to be called when the work was done. This works, but deep nesting leads to "callback hell" — code that's nearly impossible to read or debug.

**Promises**

A Promise is an object that represents a value that will be available *later*. It has three states: pending, fulfilled, or rejected.

\`\`\`js
fetch('/api/data')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
\`\`\`

**async/await**

This is syntactic sugar over Promises. It makes async code look and behave like synchronous code:

\`\`\`js
async function getData() {
  try {
    const res = await fetch('/api/data');
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
\`\`\`

Under the hood, it's still Promises. async/await just makes it far easier to reason about.`,

  4: `A server is, at its core, a computer that listens for requests and sends back responses.

That's it. The word "server" sounds intimidating, but it's just a machine — usually running Linux — that runs a program which handles incoming network connections.

**Ports**

A server has 65,535 ports. Each port is a "door" where a program can listen. HTTP traffic conventionally goes through port 80. HTTPS through 443. Your Node.js dev server probably runs on 3000 or 5000.

When you type \`http://localhost:3000\`, your browser connects to port 3000 on your own machine.

**Processes**

Your server program runs as a process on the operating system. When it crashes, the process dies — and requests stop being answered. Tools like \`pm2\` keep Node processes alive by restarting them on crash.

**Why does this matter for deployment?**

When you run \`npm run dev\`, Vite starts a process on your machine. When you close the terminal, the process dies. Deployment means running your app on *someone else's machine* — a server — that never closes.

Understanding this is what separates a developer who "just uses Vercel" from one who can confidently deploy anywhere.`,

  5: `You've run \`npm run build\`. You have a \`dist/\` folder full of HTML, CSS, and JavaScript. Now what?

**Step 1 — Get a server**

You need a Linux machine with a public IP. DigitalOcean, Hetzner, or any VPS provider. A $6/month droplet is plenty.

**Step 2 — Install Nginx**

\`\`\`bash
sudo apt update
sudo apt install nginx
\`\`\`

Nginx is a web server. It listens on port 80 and serves files. Think of it as the receptionist for your application.

**Step 3 — Upload your build files**

\`\`\`bash
scp -r ./dist/* user@your-server-ip:/var/www/html/
\`\`\`

\`scp\` is "secure copy" — it transfers files over SSH.

**Step 4 — Configure Nginx**

Edit \`/etc/nginx/sites-available/default\` and set the root to \`/var/www/html\`. For React Router to work, you need:

\`\`\`nginx
location / {
  try_files $uri /index.html;
}
\`\`\`

Without this, refreshing on any route other than \`/\` returns a 404.

**Step 5 — Reload Nginx**

\`\`\`bash
sudo nginx -t && sudo systemctl reload nginx
\`\`\`

Your app is now live. This is what every deployment platform does for you — automatically.

*And that's exactly why you need to understand it first.*`,

  6: `APIs are the connective tissue of modern software. Your React app doesn't store data — it asks a server for it, and the server asks a database. APIs are how those conversations happen.

**REST**

REST (Representational State Transfer) is a set of conventions for designing networked APIs over HTTP. The key idea: use HTTP verbs to express intent.

- \`GET /articles\` — retrieve all articles
- \`GET /articles/5\` — retrieve article with ID 5
- \`POST /articles\` — create a new article
- \`PUT /articles/5\` — update article 5
- \`DELETE /articles/5\` — delete article 5

**Status Codes**

The server's response always includes a status code. The most important ones:

- \`200 OK\` — success
- \`201 Created\` — something was successfully created
- \`400 Bad Request\` — the client sent bad data
- \`404 Not Found\` — the resource doesn't exist
- \`500 Internal Server Error\` — something broke on the server

**JSON**

Data is almost always exchanged in JSON format — a text format derived from JavaScript object syntax. Both client and server agree to speak JSON, so any language can participate.

Understanding REST means you can talk to any API — whether you built it or not.`,
};

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = articles.find((a) => a.id === parseInt(id));

  if (!article) {
    return (
      <div className="page-wrap">
        <div className="container not-found">
          <h2>Article not found</h2>
          <Link to="/articles" className="btn btn-primary">← Back to Articles</Link>
        </div>
      </div>
    );
  }

  const body = bodies[article.id] || article.excerpt;
  const others = articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="page-wrap">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-link">
          ← Back
        </button>

        {/* Header */}
        <div className="detail-header fade-up">
          <div className="detail-accent" style={{ background: article.color }} />
          <span className={`tag ${categoryColors[article.category] || "tag-gray"}`}>
            {article.category}
          </span>
          <h1 className="detail-title">{article.title}</h1>
          <p className="detail-subtitle">{article.subtitle}</p>
          <div className="detail-meta">
            <span className="detail-author-avatar" style={{ background: article.color }}>
              {article.author.split(" ").map((n) => n[0]).join("")}
            </span>
            <span>{article.author}</span>
            <span className="dot">·</span>
            <span>{article.readTime} read</span>
            <span className="dot">·</span>
            <span>{article.date}</span>
          </div>
        </div>

        {/* Body */}
        <div className="detail-body fade-up fade-up-2">
          {body.split("\n\n").map((para, i) => {
            if (para.startsWith("**") && para.endsWith("**")) {
              return <h3 key={i} className="detail-h3">{para.replace(/\*\*/g, "")}</h3>;
            }
            if (para.includes("```")) {
              const code = para.replace(/```[a-z]*\n?/g, "").replace(/```/g, "");
              return <pre key={i} className="detail-code"><code>{code.trim()}</code></pre>;
            }
            if (para.match(/^\d\./m)) {
              const items = para.split("\n").filter(Boolean);
              return (
                <ol key={i} className="detail-ol">
                  {items.map((item, j) => (
                    <li key={j}>{item.replace(/^\d\.\s/, "")}</li>
                  ))}
                </ol>
              );
            }
            if (para.startsWith("-")) {
              const items = para.split("\n").filter(Boolean);
              return (
                <ul key={i} className="detail-ul">
                  {items.map((item, j) => (
                    <li key={j}>{item.replace(/^-\s/, "")}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} dangerouslySetInnerHTML={{
                __html: para.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                            .replace(/`(.+?)`/g, "<code class='inline-code'>$1</code>")
              }} />
            );
          })}
        </div>

        {/* More Articles */}
        <div className="detail-more fade-up">
          <h3 className="detail-more__title">More Articles</h3>
          <div className="detail-more__grid">
            {others.map((a) => (
              <Link key={a.id} to={`/articles/${a.id}`} className="detail-more__card">
                <div className="detail-more__dot" style={{ background: a.color }} />
                <div>
                  <p className="detail-more__name">{a.title}</p>
                  <p className="detail-more__sub">{a.readTime} read · {a.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
