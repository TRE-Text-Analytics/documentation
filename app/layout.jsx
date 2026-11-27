import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import logoDark from '../assets/trext-logo-dark.svg'
import logoLight from '../assets/trext-logo-light.svg'
import 'nextra-theme-docs/style.css'
import './globals.css'

const SITE_URL = 'https://tre-text-analytics.github.io'
const ORG_URL = 'https://github.com/TRE-Text-Analytics'
const DOCS_REPO = `${ORG_URL}/documentation`

export const metadata = {
  title: {
    default: 'TRExt Documentation',
    template: '%s – TRExt Documentation'
  },
  description:
    'Deployment and reference documentation for the TRExt pipeline: NLP extraction of clinical free text and standardisation to OMOP CDM inside a Trusted Research Environment.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH}/favicon.svg` }
}

const logo = (
  <span className="trext-logo">
    <img src={logoDark.src} alt="TRExt" className="trext-logo__img trext-logo__img--light" />
    <img src={logoLight.src} alt="TRExt" className="trext-logo__img trext-logo__img--dark" />
    <span className="trext-logo__label">Documentation</span>
  </span>
)

const navbar = (
  <Navbar logo={logo} logoLink="/" projectLink={ORG_URL}>
    <a className="trext-nav-link" href={SITE_URL}>
      ← TRExt website
    </a>
  </Navbar>
)

const footer = (
  <Footer>
    <div className="trext-footer">
      <div>
        <img src={logoLight.src} alt="TRExt" className="trext-footer__logo" />
        <p>© {new Date().getFullYear()} TRExt Project. Funded by DARE UK / UKRI.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href={`${SITE_URL}/index.html`}>Home</a>
        <a href={`${SITE_URL}/research.html`}>Research</a>
        <a href={`${SITE_URL}/team.html`}>Team</a>
        <a href={`${SITE_URL}/contact.html`}>Contact Us</a>
        <a href={ORG_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="https://dareuk.org.uk" target="_blank" rel="noopener noreferrer">DARE UK ↗</a>
      </nav>
    </div>
  </Footer>
)

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 230, saturation: 95, lightness: { light: 57, dark: 70 } }}>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
      </Head>
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase={`${DOCS_REPO}/tree/main`}
          feedback={{ content: 'Question? Give us feedback', link: `${DOCS_REPO}/issues/new` }}
          editLink="Edit this page on GitHub"
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          nextThemes={{ defaultTheme: 'light' }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
