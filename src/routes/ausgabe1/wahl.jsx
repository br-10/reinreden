import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/wahl')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div>
            <Link to="/">&larr; back</Link>
            <div>
                <h1 className='titel'>Das war die Landtags-Wahl in RLP</h1>

                <p>Die schleichende Erosion der Demokratie setzt sich auch in RLP fort. Ein Stimmenanteil von über 20% ist eine Menetekel für die Zukunft der BRD!</p>


            </div>
        </div>
    )
}
