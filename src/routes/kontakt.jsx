import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/kontakt')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className="md:max-w-[60%] md:text-md">
            <h2 className='thema'>Kontakt</h2>
            <p>
                Datenschutzbeauftragter:<br />
                René Broich<br />
                Email: renbroi@icloud.com
            </p>
            <p>
                Wir sind am Sammeln irgendwelcher Daten nicht interessiert. <br />Allerdings freuen wir uns auch über Feedback.
            </p>
            <p>
                Wenn wir zu anderen Seiten verlinken, können wir dafür keine Verantwortung übernehmen. <br />Das geschieht auf Ihre eigene Gefahr.
            </p>
            <p>
                <Link href="/datenschutz">&rarr; weitere Informationen ...</Link>
            </p>
            <Link href="/" my="4"> &rarr; Home</Link>
        </div>

    )
}

