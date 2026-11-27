import { NotFoundPage } from 'nextra-theme-docs'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <NotFoundPage content="Report a broken link" labels="broken-link">
      <h1>Page not found</h1>
      <p>This page doesn't exist or has moved. Use the sidebar or search to find what you need.</p>
    </NotFoundPage>
  )
}
