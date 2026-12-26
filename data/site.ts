// Override NEXT_PUBLIC_SITE_URL when deploying to a different canonical domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://sanchayancse.github.io/portfolio").replace(/\/$/, "");
export const siteTitle = "Sanchayan Das | Engineering Lead & Next.js Developer";
export const siteDescription =
  "Kolkata-based Engineering Lead with 6+ years in React, Next.js and full-stack development, leading enterprise headless CMS migrations with Sitecore XM Cloud and Optimizely SaaS CMS.";
