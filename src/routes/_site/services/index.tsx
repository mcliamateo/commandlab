import { Container } from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'
import { ServiceCard } from '~/components/site/service-card'
import { services } from '~/lib/site-defaults'

export const Route = createFileRoute('/_site/services/')({
  head: () => ({ meta: [{ title: 'Services | CommandLab' }] }),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <Container size="lg" py={80}>
      <h1 className="page-title">Our services</h1>
      <p className="lead" style={{ marginBottom: 40 }}>
        Pick a service to see what we do, or get in touch and we will point you to the right one.
      </p>
      <div className="cards">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </Container>
  )
}
