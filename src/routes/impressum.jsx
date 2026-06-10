import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/impressum')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className="md:max-w-[70%]">


            <h2 className='thema'>Impressum</h2>
            <p>
                Datenschutzbeauftragter<br />
                René Broich<br />
                Email: kontakt@kulturnetz-oberes-mittelrheintal.org
            </p>
            <p>
                Wir sind am Sammeln irgendwelcher Daten nicht interessiert. Allerdings freuen wir uns auch über Feedback.
            </p>
            <p>
                Wenn wir zu anderen Seiten verlinken, können wir dafür keine Verantwortung übernehmen. Das geschieht auf Ihre eigene Gefahr.
            </p>
            <p>
                <Link href="/datenschutz">&rarr; Datenschutzerklärung</Link>
            </p>
            <Link href="/"> &rarr; Home</Link>
        </div>
    )
}
