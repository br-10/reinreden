import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/erschoepfung')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <article className="max-w-[900px] bg-white p-2 rounded-md">
      <h1>Was bleibt ist reine Erschöpfung</h1>
       <p>Sie frühstücken jeden Morgen und immer läuft ein Radiosender, der Sie mit den aktuellsten Nachrichten versorgt.</p>
       <p>Sie hören Interviews, die Presseschau und die aktuellen Kommentare.</p>
       <p>Und sofort werden Sie eingeschlossen in die Welt der politischen Rhetorik. Sie geraten so in eine Art Schlaffheit, einer nachlassenden geistigen Konzentration.</p>
       <p>Sie spüren wieder diese Anmutung von Vergeblichkeit, von Stillstand, von ewiger Wiederholung. </p>
       <p>"Wie der Wirtschaftsminister mitteilte..." hören Sie und sofort hören Sie etwas, dem sie nicht zuhören, weil sie schon die immergleiche Intonation nicht ertragen können.</p>
       <p>Und die erste Floskel dringt nach wenigen Sekunden in ihr dem Radio zugewandtem Ohr. In das andere Ohr dringt die Frage ihrer Frau. Was hat er da gerade gesagt.</p>
       <p>Ich habe es nicht verstanden, weil du dazwischen gequascht hast, antworten Sie nur ein wenig barsch, so dass ihre Frau weder verschnupft ist, noch ihrgendeine Art von Widerrede halten muss. </p><p>Ihre Frau protestiert nicht, wahrscheinlich, weil sie sich nur mal als noch lebend bemerkbar machen wollte und sowieso  der Antwort auf die Frage wie meistens vollkommen gleichgültig gegenüberstand.</p>
       <p>Mehr Konzentration und Mühe verwendete sie im gleichen Augenblick damit, die Marmeladenlücke auf der flacheren Brötchenseiten mit einem Löffel Kirschmarmelade zu schließen.</p>
       <p>Trotzdem ist ihnen nicht entgangen, dass der Wirtschaftsminister gerade eine Antwort auf eine Frage gegeben hatte, die nicht gestellt worden war. Da die Radiomoderatorin spürte, dass die unbeantwortete konkrete Frage den Wirtschaftsminister in Verlegenheit gebracht hätte, hätte sie auf eine Art Anwort bestanden.</p>
       <p>Wie so oft dreht sich das Karussell der politischen Rhetorik. Da war man ständig "Am Ende des Tages", da "musste man sich der Realität nicht verschließen.", da war mal wieder eine Aufgabe erfunden für eine Expertenkommission, die irgendwann mal in den Nachrichten zitiert wird, dann aber für immer auf den Friedhof des Vergessens platziert wird. </p>


       </article>
    </div>
  )
}
