import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/umweltschutz')({
  component: RouteComponent,
})

function RouteComponent() {
  return(
     <div>
        <h2>Umweltschutz</h2>
        <p>Was ist aus dem Umweltschutz geworden?</p>
     </div>
  )
}
