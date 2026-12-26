/** @type {import('next').NextConfig} */
const repoName = "portfolio";
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: `/${repoName}`,
};
export default nextConfig;
