import { createFileRoute } from '@tanstack/react-router'
import {useState,useActionState} from 'react'
export const Route = createFileRoute('/ausgabe1/anmeldung')({
  component: RouteComponent,
})


function RouteComponent() {
const [state,actionFunction,isPending] = useActionState();

async function ActionState(formData) {
const anrede = await formData.get('anrede');
 console.log('Anrede:', anrede);
 const titel = await formData.get('titel');
 console.log('Titel:', titel);
 const vorname = await formData.get('vorname');
 console.log('Vorname:', vorname);
 const name = await formData.get('name');
 console.log('Name:', name);
  const email = await formData.get('email');
 console.log('Email:', email);
 return 
}
  return (
  <div>
    <h1 className="text-xl text-gray-900 md:text-2xl">Anmeldung zum ersten Informationstreffen</h1>

    <form action={ActionState} >
        <label htmlFor="anrede">Anrede:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="anrede"  required />

        <label htmlFor="titel">Titel:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="titel"  required />

        <label htmlFor="vorname">Vorname:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="vorname"  required />
        
        <label htmlFor="name">Name:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="name"  required />
        
        <label htmlFor="email">E-Mail:</label>
        <input className="border block border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500" type="email" name="email" required />
        <button type="submit">Absenden</button>
        <br />
    </form>
    
    

  </div>
  )
}
