import { Link } from '@tanstack/react-router'
import type { Service } from '~/lib/site-defaults'

// Home-page services as a terminal-style directory listing: one row per service, linking to its page.
export function ServiceIndex({ services }: { services: Service[] }) {
  return (
    <ol className="svc-index">
      <li className="svc-head" aria-hidden="true">
        <span>ID</span>
        <span>Service</span>
        <span>Scope</span>
        <span />
      </li>
      {services.map((s, i) => (
        <li key={s.slug}>
          <Link to="/services/$slug" params={{ slug: s.slug }} className="svc-row">
            <span className="svc-id">{String(i + 1).padStart(2, '0')}</span>
            <span className="svc-name">{s.title}</span>
            <span className="svc-caption">{s.caption}</span>
            <span className="svc-go" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
