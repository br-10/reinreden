import { createFileRoute, Link } from '@tanstack/react-router'
import Artikel from '@/components/artikel'
export const Route = createFileRoute('/ausgabe2/rhein2')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div>

            <div className='flex-1 bg-white p-2 rounded-md'>

                <section className="p-2">
                    <h1 className="titel">Ausgabe 2</h1>
                    <h2>Alle Artikel</h2>
                    <p>Die nächste Ausgabe von Rheinreden erscheint Ende Juli</p>

                </section>
            </div>

        </div>
    )
}
