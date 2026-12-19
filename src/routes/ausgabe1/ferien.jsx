import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/ferien')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <div>
  <h2>Öffnungszeiten in den Sommerferien</h2>
  <p>
    In den Sommerferien bleibt Alma geschlossen.
  </p>
  </div>
  )
}
