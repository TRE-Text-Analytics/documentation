import nextra from 'nextra'

// The site is served from https://tre-text-analytics.github.io/<repo-name>.
// BASE_PATH is set by the GitHub Actions workflow from the repository name;
// it defaults to /documentation for local development.
const basePath = process.env.BASE_PATH ?? '/documentation'

const withNextra = nextra({
  search: { codeblocks: false },
  defaultShowCopyCode: true
})

export default withNextra({
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }
})
