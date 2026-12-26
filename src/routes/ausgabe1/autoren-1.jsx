import { createFileRoute,Link } from '@tanstack/react-router'

import Autor from '@/data/autoren.js'

export const Route = createFileRoute('/ausgabe1/autoren-1')({
  component: RouteComponent,
  
})

function RouteComponent() {
   
    return (
     
        <div>
          <Link className="text-gray-900 pr-2 rounded-md hover:bg-gray-300" to="/ausgabe1/rhein1">&larr; back</Link>
             <h1 className='titel py-2 hover:bg-gray-300'> Autorenverzeichnis</h1>
             <p>Vielleicht sind Sie dabei!</p>
             
             {/* {Autor.map((autor,index) => (
                <p key={index}><span className="bolder text-xl">{autor.klarname}</span><br/>{autor.organisation}<br/>{autor.info.join(",  ")}</p>
             ))} */}
        </div>
        )}
