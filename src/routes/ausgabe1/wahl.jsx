import { createFileRoute, Link } from '@tanstack/react-router'
import React, { Suspense, lazy } from 'react'
import Bild2 from '@/assets/ausgabe1/salon1-1.jpeg'
const Bilder = lazy(() => import('@/components/Bilder'))

export const Route = createFileRoute('/ausgabe1/wahl')({
    component: RouteComponent,
})  

function RouteComponent() {
    return (
        <div>
            <Link to="/ausgabe1/rhein1">&larr; back</Link>
           <div className="flex flex-col gap-5 md:flex-row">
                <div className="flex-1">
                <h1 className='arttitel'>Das war die Landtags-Wahl in RLP</h1>

                <p>Die schleichende Erosion der Demokratie setzt sich auch in RLP fort. Ein Stimmenanteil von über 20% ist eine Menetekel für die Zukunft der BRD!</p>


            </div>

            <div className="flex-1 md:mt-10"> 
                  <Bilder bild={Bild2} titel="Salon in der Stadtmühle" w={650} />
               
            </div>
            </div>
        </div>
    )
}   
