import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/die-redaktion')({
    component: RouteComponent,
})

function RouteComponent() {

    return (
        <div>
            <article>
                <h2>Die Redaktion</h2>
                <p>Noch gibt es keine Redaktion und kein abgeschlossenes Konzept. Für die Redaktion suchen wir Menschen von 16-106.</p>
                <p>Die Redaktion soll eine Satzung erstellen für das Zeitungsprojekt. Neben anderen Fragen sollen auch Kriterien festgelegt werden, welche eingereichten Artikel veröffentlicht werden und welche nicht.</p>
                <p>
                    An der Konzeption soll von allen Beteiligten gearbeitet werden. Entscheidungen sollen mit einfacher Mehrheit erfolgen.
                </p>
                <p>
                    Wir haben dein Interesse geweckt? Dann schreibe uns eine Email mit wenigen Information zur Person. Wir werden dich dann zu einer Redaktionssitzung oder zu einem Gespräch einladen.
                </p>
                <p>Für´s erste trägen die Verantwortung die Vorsitzenden des K.O.M und die Mitglieder des K.O.M, die sich im Zeitungsprojekt engagieren wollen.</p>
                {/* <Link to={location.href} >back</Link> */}
            </article>
        </div>
    )
}
