import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/warum-gibt-es-uns')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <h1>Warum wir eine Online-Zeitung machen</h1>
      <p>Wir haben den Mut uns unseres eigenen Verstandes zu bedienen.
        Deshalb wollen wir ein Teil der lokalen Öffentlichkeit sein.</p>
      <p>Wir gehen davon aus, dass mehr Menschen etwas zu sagen, als man denkt.</p>
      <p>
        Der demokratische Diskurs ist das schlagende Herz einer Gesellschaft.
        Sein innerer Anspruch ist es, im Diskurs eine Einigung zu erzielen in Fragen, die die Gemeinschaft aller Bürger:innen betreffen.
        Wir wollen, dass die Bürger:innen eine wichtige Stimme haben in dem Konzert der Öffentlichen Meinung und fragen deshalb, sind sie nur Betroffene oder kommen sie auch zur Geltung?
      </p>
    </div>
  )
}
