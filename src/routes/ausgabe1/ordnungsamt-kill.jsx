import { createFileRoute,Link } from '@tanstack/react-router'
import B1 from '@/assets/ausgabe1/salon1-3.jpg'
import B2 from '@/assets/ausgabe1/peter-klohmann.jpg'
// import { Bilder } from '@/components/Bilder'
import React, { Suspense, lazy } from 'react'
import Loading from '@/components/loading'
export const Route = createFileRoute('/ausgabe1/ordnungsamt-kill')({
    component: RouteComponent,
})

const Bilder = lazy(() => import('@/components/Bilder'))

function RouteComponent() {
    return (
        <>
         <Link to="/ausgabe1/rhein1">&larr; back</Link> 
            <h1>Die Stadtmühle in Sankt Lorchhausen</h1>
            <div className='flex flex-col gap-10 md:flex-row'>

                <div className='flex-1'>
                    <Suspense fallback={<Loading />}>
                        <Bilder bild={B1} titel="Theaterveranstaltung in der Stadtmühle" />
                    </Suspense>
                    <Suspense fallback={<Loading />}>
                        <Bilder bild={B2} titel="Jazzabend in der Stadtmühle" />
                    </Suspense>

                </div>
                <div className='flex-1'>
                    <h2>Ja, die Sicherheit.</h2>
                    <p>Auf das Leben kann man verzichten, auf Sicherheit nicht. So könnte man denken, wenn man zum Zynismus neigt. Zumindestens im Fall der Stadtmühle.</p>
                    <p>Jeder, der schon mal das Vergnügen hatte, bei einer Veranstaltung zu Gast zu sein in den Räumen der Malerin Frau Evelyn Sattler, wird irgendeine Form der Entlastung suchen, um sich vom Schmerz zu befreien, der vom Verlust eines derartigen Kulturraums ausgelöst wird.</p>
                    <p>Wir vom K.O.M haben dort einige Verstaltungen durchgeführt und hatten die Räume jedes Jahr nutzen wollen für Dialog, Theater und Musikveranstaltungen.</p>
                    <p>Nie hatte irgendein Amt Sicherheitsbedenken geäußert.</p>
                    <p>Aber dann 2025 das Verbot weiterer Veranstaltungen vom Ordnungsamt wegen Verletzung von Bandschutzvorschriften.</p>
                    <p>Das Gebäude geht über 3 Etagen, das Erdgeschoss, der Ort, wo die Veranstaltungen stattfanden, hat zahlreiche Fluchtausgänge.</p>
                    <p>Wenn jeder Veranstaltungsort so ausgestattet wäre, wäre das ein unschätzbarer Gewinn für die Sicherheit bei Veranstaltungen.</p>
                    <p>Frau Sattler und ihr Mann hatten das wunderbare Gebäude vor dem Abriß bewahrt.</p>
                    <p>Es war ein großer Parkplatz geplant.</p>
                    <p>Bei weiterer Zerstörung von speziellen wunderbaren Orten in den Städten am Rhein kann tatsächlich ein riesiger Parkplatz entstehen.</p>
                    <p>Die SUVs werden sich freuen und die Brandgefahr ist dann auch reduziert.</p>
                    <p>Von unseren Veranstaltungen finden sich ein paar Bilder auf unserer K.O.M Seite.</p>
                </div>
            </div>
        </>
    )
}
