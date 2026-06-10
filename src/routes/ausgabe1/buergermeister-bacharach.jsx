import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ausgabe1/buergermeister-bacharach')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <div>
            <h1>Der Bürgermeister Dieter Kemmer</h1>
            <p>Seit nun 1 Jahr ist er im Amt. Hier ein Interview zum Online-Hören:</p>
        </div>
    )
}
