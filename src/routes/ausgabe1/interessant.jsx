import { createFileRoute } from '@tanstack/react-router'
import React, { Suspense, lazy } from 'react'
import Loading from '@/components/loading'
import Bilder from '@/components/Bilder'
import B2 from '@/assets/ausgabe1/peter-klohmann.jpg'
export const Route = createFileRoute('/ausgabe1/interessant')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>

 <Suspense fallback={<Loading />}>
                        <Bilder bild={B2} titel="Jazzabend in der Stadtmühle" w={650} />
                    </Suspense>

      <h1 className='titel'>Interessant</h1>
        
        <p>sfasdfs fa s fasd fsadf a</p>
    </div>
  )
}
