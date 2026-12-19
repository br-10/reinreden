import { createFileRoute,Link } from '@tanstack/react-router'
import React from 'react'
import MyContext from '@/context/MyContext'
export const Route = createFileRoute('/ausgabe1/buergermeister-bacharach')({
    component: RouteComponent,
})

function RouteComponent() {
    const { sprache } = React.useContext(MyContext)
    return (
        <div>
            <Link to="/ausgabe1/rhein1">&larr; back</Link>
            <h1>Der Bürgermeister Dieter Kemmer</h1>
            <p>{sprache === 0 ? "Seit nun 1 Jahr ist er im Amt. Hier ein Interview zum Online-Hören:" : sprache === 1 ? "For the past year, he has been in office. Here is an interview for online listening:" : "С тех пор, как он находится в должности. Вот интервью для онлайн-прослушивания:"}</p>
        </div>
    )
}
