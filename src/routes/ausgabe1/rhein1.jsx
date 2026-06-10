import { createFileRoute, Link } from '@tanstack/react-router'
import Bild from '@/assets/klasse.jpg'

import Artikel from '@/components/artikel'
import { motion } from 'motion/react'
import React, { lazy, Suspense } from 'react'
import Loading from '@/components/loading'

export const Route = createFileRoute('/ausgabe1/rhein1')({
    component: RouteAusgabe1,
})

const Bilder = lazy(() => import('@/components/Bilder'))

function RouteAusgabe1() {
    return (
        <div>

            <div className='flex-1 bg-white p-2 rounded-md'>

                <section>
                    <h1 className="titel">Ausgabe 1</h1>
                    <h2>Alle Artikel</h2>

                    <Artikel linkref="/ausgabe1/aus-den-medien" link2="https://open.spotify.com/episode/6AQwVUrK7s6whbBu1ro3l8?si=gFzwD52vRI2KXippRLF6ug&nd=1&dlsi=9fe1dc62fc47461c" titel="Ist Made in Germany am Ende" info=" | für Zeit-Abonennten" info2=" | auf spotify" />
                    <Artikel author="rene" linkref="/ausgabe1/wahl" titel="Wahl" info="Die Wahl ist entschieden. Wie geht es nun weiter. Das schreibt uns Herr K." />
                    <Artikel author="rene" linkref="/ausgabe1/buergermeister-bacharach" titel="Bürgermeister sein" info="Von den Mühen der Ebenen" />
                    <Artikel author='rene broich' linkref="/ausgabe1/ordnungsamt-kill" titel="Tod einer Kulturinstitution unvermeidlich?" info="Näheres über Ordung, Tod & Leben" />

                </section>
            </div>

        </div>

    )

}


