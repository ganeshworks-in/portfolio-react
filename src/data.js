// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  first: "Tejashwini",
  last: "Somu",
  email: "tejashwinisomu25t@gmail.com",
  phone: "+918008818166",
  phoneLabel: "+91 80088 18166",
  linkedin: "https://linkedin.com/in/tejashwini-somu-03085b227",
  intro: "Full-stack dev who turns messy requirements into smooth React screens, and keeps the Node back end honest.",
  stickers: [
    ["Full-Stack Developer", "var(--yel)"],
    ["3 years, US clients", "var(--mint)"],
    ["Hyderabad, India", "#FFA3CB"],
  ],
  about: [
    "I’ve spent three years shipping web apps for US clients at Accenture. I’m happiest in React, Redux and clean REST integrations, but I like the unglamorous work too: squashing production bugs, raising Jest coverage and keeping SonarQube green.",
    "I moved our front end to Vite and the build speed said thanks. I’m also certified in GitHub Copilot and agentic AI, so yes, I use the robots.",
  ],
}

export const stats = [
  [3, "years shipping", "var(--yel)"],
  [2, "private npm packages", "var(--mint)"],
  [5, "certs and badges", "#FFA3CB"],
  [1, "Vite migration", "var(--sky)"],
]

export const skills = {
  "Frontend": ["React.js", "Redux", "NgRx", "JavaScript (ES6)", "HTML5", "CSS3", "Material UI", "Bootstrap", "Responsive Design"],
  "Backend and APIs": ["Node.js", "Express.js", "REST APIs", "JWT Auth", "MVC", "Swagger", "Postman"],
  "Data": ["PostgreSQL", "MongoDB", "MySQL"],
  "Build and CI/CD": ["Vite", "Webpack", "npm", "Jenkins", "GitHub Actions"],
  "Testing and quality": ["Jest", "Jasmine", "Karma", "SonarQube"],
  "Tools and delivery": ["Git", "GitHub", "JIRA", "Confluence", "VS Code", "Agile"],
  "AI": ["GitHub Copilot", "AI Business Professional", "Agentic AI"],
}

export const ticker = ["React", "Redux", "Node.js", "JavaScript", "Express", "MongoDB", "Vite", "Jest", "Jenkins", "GitHub Actions", "Agentic AI"]

export const jobs = [
  {
    title: "Packaged App Development Analyst",
    meta: "Accenture Solutions, Hyderabad · Aug 2023 to present",
    bullets: [
      "Built reusable React components and responsive UIs for enterprise web apps used by US clients.",
      "Managed complex front-end state with Redux and NgRx.",
      "Integrated REST APIs, including validation, error states and data presentation.",
      "Migrated the front-end architecture to Vite, cutting dev build time and boosting performance.",
      "Fixed production defects and UI bugs by tracing front-end behaviour and API calls.",
    ],
    more: [
      "Raised unit test coverage with Jest and cleaned up code smells with SonarQube.",
      "Used Jenkins for CI/CD, Git and GitHub for collaboration, and joined code reviews.",
      "Worked in Agile/Scrum with devs and QA, closing stories and defects inside sprint timelines.",
    ],
  },
  {
    title: "MERN Stack Intern",
    meta: "Brain-OVision, Remote · Jun to Dec 2021",
    bullets: [
      "Built full-stack features with React.js, Node.js, Express.js and MongoDB.",
      "Made reusable UI components, wired up APIs and debugged alongside senior devs.",
    ],
  },
]

export const projects = [
  { tag: "Work project", bg: "var(--mint)", title: "KpInfoBlock and KpLabel", chips: ["npm", "React", "Design systems"],
    text: "Two private npm packages of configurable UI components, used across internal apps so teams stop rebuilding the same patterns. I handled the build, versioning and internal distribution." },
  { tag: "Android", bg: "var(--yel)", title: "Road Damage Awareness", chips: ["Android", "Image upload", "Civic tech"],
    text: "An app where citizens report damaged roads with photos and feedback. Authorities receive structured complaints with visual evidence, so fixes start faster." },
  { tag: "Machine learning", bg: "#FFA3CB", title: "Stock Price Prediction", chips: ["ARIMA", "LSTM", "XGBoost"],
    text: "Forecasting trends from historical market data. I compared ARIMA, LSTM and XGBoost with statistical metrics to see which approach predicts best." },
]

export const education = [
  { title: "B.Tech, Information Technology", school: "Vignan’s Institute of Engineering for Women", meta: "2019 to 2023 · CGPA 7.6/10" },
  { title: "MBA, Finance (Distance)", school: "Andhra University", meta: "2024 to 2026" },
]

export const certs = ["GitHub Copilot", "AI Business Professional", "Accenture Agentic AI", "Deloitte STEM Connect", "Techgenics Merit Holder"]
