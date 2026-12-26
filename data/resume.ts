export const profile = {
  name: "Sanchayan Das",
  title: "Engineering Lead at Persistent Systems",
  location: "Kolkata, India",
  email: "sanchayandas1996@gmail.com",
  linkedin: "https://www.linkedin.com/in/sanchayan-das-sd/",
  intro:
    "Based in Kolkata, India, I am an Engineering Lead and full-stack software developer with 6+ years building React.js, Next.js, TypeScript, and MERN stack applications. I lead teams delivering headless CMS projects, including Sitecore XM Cloud and Optimizely SaaS CMS migrations.",
};

export const migrations = [
  { from: "OpenText", to: "Optimizely SaaS CMS", client: "Mount Sinai Health System" },
  { from: "Sitecore 10.3", to: "Sitecore XM Cloud", client: "GoTo, LogMeIn, Grasshopper" },
];

export type Job = {
  client: string; role: string; summary: string; points: string[]; stack: string;
};

export const jobs: Job[] = [
  {
    client: "Mount Sinai Health System",
    role: "Engineering Lead, Optimizely CMS Lead",
    summary: "Migrating OpenText to Optimizely SaaS CMS with a Next.js headless application.",
    points: [
      "Lead the backend and frontend teams.",
      "Write full-stack code and resolve technical and functional issues for the team.",
    ],
    stack: "React, Next.js, TypeScript, GraphQL, Optimizely SaaS CMS, Sitecore, Storybook, Tailwind CSS, Vercel, Python",
  },
  {
    client: "GoTo, LogMeIn, Grasshopper",
    role: "Engineering Lead",
    summary: "Moved several GoTo products from Sitecore 10.3 to Sitecore XM Cloud on a Next.js headless stack.",
    points: [
      "Shipped a software update that cut system errors by 30% and improved application performance by 25%.",
      "Led a cross-functional team to a 50% increase in positive feedback and 20% fewer complaints.",
      "Built reusable components with Next.js and React Storybook.",
      "Estimated Jira stories, assigned work, reviewed code, and managed production releases with CI/CD.",
      "Ran team sessions on Next.js, Vercel, Jest, and Tailwind CSS.",
      "Worked directly with the client on requirements and demos.",
    ],
    stack: "React, Next.js, TypeScript, GraphQL, Sitecore XM Cloud, Storybook, Tailwind CSS, SCSS, Vercel",
  },
  {
    client: "Senegal Software CRM",
    role: "Lead Software Engineer",
    summary: "Full-stack MERN CRM, including research into Generative AI features.",
    points: [
      "Handled analysis, development, and unit testing.",
      "Managed a small team and assigned tasks.",
      "Earned a 10/10 CSAT score from the client.",
    ],
    stack: "React, TypeScript, Redux, React Query, Node.js, PostgreSQL, AWS Lambda, Microservices, Gen AI",
  },
  {
    client: "Saville CRM",
    role: "Lead Software Engineer",
    summary: "Owned the entire frontend, including a complex dashboard built on CSS Grid.",
    points: [
      "Integrated the frontend with backend services.",
      "Led client communication and code reviews for a small team.",
    ],
    stack: "HTML, CSS, JavaScript, ASP.NET MVC, .NET Razor Pages, SonarCloud",
  },
  {
    client: "Olivela",
    role: "Lead Software Engineer",
    summary: "Full-stack e-commerce platform on Shopify Plus.",
    points: [
      "Estimated and assigned work, reviewed code, and managed deployments.",
      "Closed all bugs on critical customer engagements.",
      "Earned a 10/10 CSAT score from the client.",
    ],
    stack: "Next.js, React, Redux, GraphQL, Webpack, Shopify Plus, Algolia, Netlify, Klaviyo",
  },
  {
    client: "EAB Global",
    role: "Lead Software Engineer",
    summary: "Multi-tenant university management platform built on the MERN stack.",
    points: ["Estimated and assigned tasks, reviewed code, and managed a small team.", "Closed all bugs on critical customer engagements."],
    stack: "React, Node.js, CSS-in-JS, Bootstrap, GitLab, Jira",
  },
  {
    client: "Acceliya",
    role: "Lead Software Engineer",
    summary: "Frontend for a claim management system.",
    points: ["Led client demos and requirements discussions.", "Closed all bugs on critical customer engagements."],
    stack: "Angular, SCSS, Bootstrap, GitLab, Jira",
  },
];

export const earlier = {
  company: "Sare Team Pvt Ltd (product startup, Ahmedabad)",
  dates: "Oct 2020 to Mar 2022",
  role: "Senior Full-Stack (MERN) Developer",
  summary:
    "Architected the full backend for Roleit, a short-video and chat app in the style of TikTok: messaging, email, push notifications, video streaming, SSO, OTP, and role-based access. Also built the admin panel from scratch.",
  stack: "Node.js, Express, GraphQL, Socket.io, Redis, MongoDB, AWS, Next.js, Redux",
};

export const skills: { group: string; items: string }[] = [
  { group: "Frontend", items: "React, Next.js, TypeScript, JavaScript, Redux, React Query, React Native, Angular, Storybook, Tailwind CSS, SCSS, Webpack" },
  { group: "Backend", items: "Node.js, NestJS, Express, REST, GraphQL, Microservices, Socket.io, ASP.NET MVC" },
  { group: "Data", items: "MongoDB, PostgreSQL, SQL, Redis" },
  { group: "Headless CMS", items: "Sitecore XM Cloud, Optimizely SaaS CMS, OpenText, Shopify Plus" },
  { group: "Cloud and delivery", items: "AWS (Lambda, S3, EC2), Docker, Vercel, Netlify, CI/CD, Git, Jest" },
  { group: "Leadership", items: "Team management, task estimation, code review, mentoring, client communication, Agile" },
];

export const recognition = [
  "Top Talent Award at Persistent Systems for FY24, FY25, and FY26",
  "Bravo Team Award at Persistent Systems, eight times from 2022 to June 2026",
  "Pre-screening evaluator, Smart India Hackathon 2022",
  "Winner, KIIT Fest Hackathon 2019",
  "Second runner-up, SMARTBITHACK 2018",
];

export const certifications = [
  "Claude Code 101 and Claude 101, Anthropic (2026)",
  "Azure AI Fundamentals AI-900 and AI-901, Microsoft (2026)",
  "Generative AI Overview for Project Managers, PMI (2026)",
  "Cursor AI, Gen AI Practitioner, Gen AI Foundation, Frontend (React) Tech Lead, Persistent Systems",
];

export const education = [
  { name: "B.Tech, Computer Science and Engineering", where: "KIIT University, Bhubaneswar", year: "2021" },
  { name: "Diploma, Computer Science and Technology", where: "Kingston Polytechnic College, Kolkata", year: "2017" },
];

export const roles = ["Engineering Lead", "Next.js Architect", "Headless CMS Specialist", "Full-Stack Developer"];

export const metrics = [
  { to: 6, suffix: "+", label: "Years building full-stack products" },
  { to: 30, suffix: "%", label: "Fewer system errors after one release" },
  { to: 25, suffix: "%", label: "Faster application performance" },
  { to: 50, suffix: "%", label: "More positive customer feedback" },
  { to: 10, suffix: "/10", label: "Client CSAT on two projects" },
];

export const marquee = [
  "React", "Next.js", "TypeScript", "Node.js", "NestJS", "GraphQL", "Sitecore XM Cloud", "Optimizely",
  "Tailwind CSS", "Storybook", "Redux", "MongoDB", "PostgreSQL", "Redis", "AWS Lambda", "Docker", "Vercel", "Jest",
];
