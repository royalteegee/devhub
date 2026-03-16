export const articles = [
  {
    id: 1,
    title: "Understanding the DOM",
    subtitle: "The browser's living blueprint",
    excerpt:
      "Every web page you visit is a tree of objects. Learn how browsers parse HTML, build the Document Object Model, and why it matters for every JavaScript operation you write.",
    author: "Ada Okonkwo",
    category: "Web Fundamentals",
    date: "Mar 1, 2025",
    readTime: "5 min",
    featured: true,
    color: "#E07A5F",
  },
  {
    id: 2,
    title: "CSS Grid vs Flexbox",
    subtitle: "Picking the right tool for layout",
    excerpt:
      "Two powerful layout systems — each shines in different scenarios. Here's a practical guide to choosing between them so your layouts stop fighting you.",
    author: "Zara Mensah",
    category: "CSS",
    date: "Mar 4, 2025",
    readTime: "7 min",
    featured: false,
    color: "#81B29A",
  },
  {
    id: 3,
    title: "JavaScript Promises",
    subtitle: "Async code without the headache",
    excerpt:
      "Callbacks, Promises, async/await — we break down each pattern, explain why they exist, and show you exactly when to reach for each one.",
    author: "Emeka Chukwu",
    category: "JavaScript",
    date: "Mar 8, 2025",
    readTime: "8 min",
    featured: true,
    color: "#3D405B",
  },
  {
    id: 4,
    title: "What Is a Server?",
    subtitle: "Before containers, there was iron",
    excerpt:
      "Before you understand Docker, you need to understand what a server actually does. We start from scratch: hardware, OS, processes, ports.",
    author: "Emeka Chukwu",
    category: "DevOps",
    date: "Mar 12, 2025",
    readTime: "10 min",
    featured: false,
    color: "#F2CC8F",
  },
  {
    id: 5,
    title: "Manual React Deployment",
    subtitle: "Ship it without the magic",
    excerpt:
      "npm run build gives you a dist/ folder. But how does it get to a server? We walk through the entire manual deployment pipeline — SCP, Nginx, and beyond.",
    author: "Ada Okonkwo",
    category: "DevOps",
    date: "Mar 15, 2025",
    readTime: "12 min",
    featured: true,
    color: "#2a6fc4",
  },
  {
    id: 6,
    title: "REST APIs Explained",
    subtitle: "How client and server talk",
    excerpt:
      "GET, POST, PUT, DELETE — REST isn't just acronyms. Understand the conventions behind API design so you can build and consume them confidently.",
    author: "Zara Mensah",
    category: "Backend",
    date: "Mar 18, 2025",
    readTime: "6 min",
    featured: false,
    color: "#E07A5F",
  },
];

export const team = [
  {
    id: 1,
    name: "Ada Okonkwo",
    role: "Lead Instructor",
    bio: "Full-stack engineer with 8 years in production systems. Believes the best way to learn is to break things on purpose — then fix them.",
    skills: ["React", "Node.js", "AWS", "PostgreSQL"],
    avatar: "AO",
    color: "#E07A5F",
  },
  {
    id: 2,
    name: "Emeka Chukwu",
    role: "DevOps Engineer",
    bio: "Turned coffee into pipelines. Specialises in teaching deployment strategies from bare-metal manual deploys all the way to fully automated CI/CD.",
    skills: ["Docker", "Linux", "Nginx", "GitHub Actions"],
    avatar: "EC",
    color: "#3D405B",
  },
  {
    id: 3,
    name: "Zara Mensah",
    role: "Frontend Specialist",
    bio: "Pixel-perfect by nature. Passionate about CSS architecture, accessibility, and building UIs that feel alive without being annoying.",
    skills: ["React", "TypeScript", "CSS", "Figma"],
    avatar: "ZM",
    color: "#81B29A",
  },
];

export const categoryColors = {
  "Web Fundamentals": "tag-orange",
  CSS: "tag-green",
  JavaScript: "tag-blue",
  DevOps: "tag-gray",
  Backend: "tag-orange",
};

export const stats = [
  { label: "Articles", value: "24" },
  { label: "Students Taught", value: "142" },
  { label: "Lessons", value: "36" },
  { label: "Completion Rate", value: "87%" },
];
