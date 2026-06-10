import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/datenschutz')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div className="md:max-w-[70%]">
            <h2 className='thema'>Datenschutzerklärung</h2>
            <p className="text-md py-2">
                Wir sind am Sammeln irgendwelcher Daten nicht interessiert. Allerdings freuen wir uns auch über Feedback.

            </p>
            <p className="text-md py-2">
                Wenn wir zu anderen Seiten verlinken, können wir dafür keine Verantwortung übernehmen. Das geschieht auf Ihre eigene Gefahr.
            </p>
            <p className="text-md py-2" >
                Jeder Provider speichert für kurze Zeit einige technische aber unpersönliche Daten wie z.B. Ihre IP-Adresse, Ihr Browsermodell und ähnliche technische Daten.
                <br /> Diese werden aber nach kurzer Zeit wieder von den Serverbetreibern gelöscht.

            </p>
            <p className="text-md py-2" >Wir werden an der ein oder anderen Stelle externe Medien wie Videos auf dieser Seite zur Verfügung stellen.</p>
            <p className="text-md py-2">In diesem Fall können wir nicht umhin, auf externe Dienstleister wie Vimeo und andere zurückzugreifen.</p>
            <p className="text-md py-2">Sobald Sie sich auf dieser Webseite diese Medien anschauen, unterliegen Sie den Datenerfassungsstrategien dieser Dienstleister.</p>
            <p className="text-md py-2" >Sie können Ihre Browsereinstellungen so wählen, dass der Zugriff Dritter eingeschränkt ist. Wenn Ihnen das nicht genügt, verzichten Sie bitte auf den Konsum medialer Angebote.</p>
            <p className="text-md py-2">
                Datenschutzbeauftragter:<br />
                René Broich<br />
                Email: kontakt@kulturnetz-oberes-mittelrheintal.org
            </p>
            <p className="text-md py-2"  >Ich habe die Datenschutzerklärung zur Kenntnis genommen. Mit der Nutzung dieser Webseite/App stimme ich den Datenschutzbestimmungen zu.</p>
            <Link href="/"> &rarr; Home</Link>
        </div>
    )
}
