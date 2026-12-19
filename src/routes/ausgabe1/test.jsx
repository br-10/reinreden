import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/test')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <div>
  <h2>Der Test</h2>
  <p>
    In den Sommerferien machen wir eine Zeitung.
  </p>
  </div>
  )
}
