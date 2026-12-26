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

    <form className='bg-gray-100 p-3'  action={ActionState} >
      
        <label htmlFor="anrede">Anrede:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="anrede"  required />
        <label htmlFor="titel">Titel:</label>
        <input className="mr-5border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="titel"  required />
        
 <div className="grid grid-cols-1  md:grid-cols-3 gap-3 lg:w-4/5  ">
       <div>
        <label htmlFor="vorname">Vorname:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="vorname"  required />
        </div>
        <div>
        <label htmlFor="name">Name:</label>
        <input className="border mb-6 block border-gray-300 rounded-md shadow-sm   focus:outline-none focus:ring-blue-500" type="text" name="name"  required />
      </div>
      </div>
        <label htmlFor="email">E-Mail:</label>
        <input className="border block border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500" type="email" name="email" required />
        <button className="bg-blue-500 cursor-pointer mt-6 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" type="submit">Absenden</button>
       
    </form>
    
    

  </div>
  )
}
