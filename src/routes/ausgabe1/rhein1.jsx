import { createFileRoute,Link } from '@tanstack/react-router'
// import { createFileRoute, Link } from '@tanstack/react-router'
import Bild1 from '@/assets/ausgabe1/klasse.jpg'
import Bild2 from '@/assets/ausgabe1/salon1-1.jpeg'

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
        <div className='max-w-[900px]'>
       <Link className="text-white p-2 rounded-md hover:bg-gray-300 hover:text-gray-900 bg-gray-500" to="/ausgabe1/autoren-1">&larr;Alle Autoren</Link>
       
            <div className='flex-1 bg-white p-2 rounded-md'>

                <section>
                    <h1 className="titel">Ausgabe 1</h1>
                    <h2>Alle Artikel</h2>

                    {/* <Artikel author="rene" linkref="/ausgabe1/aus-den-medien" link2="https://open.spotify.com/episode/6AQwVUrK7s6whbBu1ro3l8?si=gFzwD52vRI2KXippRLF6ug&nd=1&dlsi=9fe1dc62fc47461c" titel="Ist Made in Germany am Ende" info=" | für Zeit-Abonennten" info2=" | auf spotify"  /> */}
                    <Artikel bild={Bild1}  author='rene broich' linkref="/ausgabe1/ferien"
                       titel="Ferienregelung Öffnungszeiten" info="Alma Öffnungszeiten" />
                    <Artikel  author='rene broich' linkref="/ausgabe1/erschoepfung"
                       titel="Nur noch Erschöpfung" info="Das Leiden am politischen Diskurs" />
                   
                    <Artikel bild={Bild2} author="rene" linkref="/ausgabe1/erschoepfung" titel="Wahl" info="Die Wahl ist entschieden. Wie geht es nun weiter. Das schreibt uns Herr K." />
                    
                    <Artikel author="rene" linkref="/ausgabe1/buergermeister-bacharach" titel="Bürgermeister sein" info="Von den Mühen der Ebenen" />
                   
                    <Artikel author='rene broich' linkref="/ausgabe1/ordnungsamt-kill" titel="Tod einer Kulturinstitution unvermeidlich?" info="Näheres über Ordung, Tod & Leben" />
                    
                    <Artikel author='rene broich' linkref="/ausgabe1/alma" titel="Das ist Alma" info="Näheres über Alma" />
                    <Artikel author='rene broich' linkref="/ausgabe1/interessant" titel="Das ist interessant" info="Interessante ENTW" />
                     <Artikel author='rene broich' linkref="/ausgabe1/umweltschutz" titel="Umweltschutz 50 Jahre Klimareport" info="" />


                </section>
            </div>

        </div>

    )

}


