// Override NEXT_PUBLIC_SITE_URL when deploying to a different canonical domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://sanchayancse.github.io/portfolio").replace(/\/$/, "");
export const siteTitle = "Sanchayan Das | React, Next.js & Sitecore Developer";
export const siteDescription =
  "Kolkata Engineering Lead with 6+ years in React.js, Next.js, TypeScript and MERN stack development, plus Sitecore XM Cloud and Optimizely SaaS CMS migrations.";
