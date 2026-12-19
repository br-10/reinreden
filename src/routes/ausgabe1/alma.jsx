import { createFileRoute, Link } from '@tanstack/react-router'
import B2 from '@/assets/ausgabe1/peter-klohmann.jpg'
import Loading from '@/components/loading'
import MyContext from '@/context/MyContext'
import React,{lazy,Suspense} from 'react'
const Bilder = lazy(() => import('@/components/Bilder'))
export const Route = createFileRoute('/ausgabe1/alma')({
    component: RouteComponent,
})

function RouteComponent() {
    const { sprache } = React.useContext(MyContext)
    return (
        <div>
             <h1 className='titel'>Das ist Alma {sprache === 0 ? "in Deutsch" : sprache === 1 ? "in English" : "in Russisch"}</h1>
            <Link to="/">&larr; back</Link>
            <div className="flex flex-col gap-5 md:flex-row">
                <div className="flex-1">
               
                <Suspense fallback={<Loading />}>
                        <Bilder bild={B2} titel="Jazzabend in der Stadtmühle" w={555} />
                </Suspense>
              

            </div>
            <div className="flex-1">    
                  <p>Die schleichende Erosion der Demokratie setzt sich auch in RLP fort. Ein Stimmenanteil von über 20% ist eine Menetekel für die Zukunft der BRD!</p>

            </div>
            </div>
        </div>
    )
}
