import { Outlet, createRootRoute, useLocation } from '@tanstack/react-router'
// import { TanStackRouterDevtoolpel } from '@tanstack/react-router-devtools'
// import { TanStackDevtools } from '@tanstack/react-devtools'
import MyContext from '../context/MyContext'
import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
//import useLocalStorage from '../hooks/use-local-storage'
export const Route = createRootRoute({
  component: RootComponent,
})



// const Greet = [
//   "Viel Spaß und Erfolg beim Lernen!",
//   "Have fun and success while learning!",
//   "Amuse-toi bien et beaucoup de succès dans ton apprentissage !",
//   "Бажаю успіхів і задоволення від навчання!",
//   "أتمنى لك المتعة والنجاح في التعلّم!"
// ]

// type MeProps = {
//   sprache: number
// }

// const Me = ({ sprache }: MeProps) => {

//   const [so, setSo] = React.useState("")
//   const [pupil, setName] = useLocalStorage("pupil", "")
//   const lo = useLocation()


//   return (
//     <div>

//       {typeof window !== "undefined" && pupil !== "" ? (
//         <>
//           {
//             lo.pathname === "/" && <p className='my-0'>{`Hi ${pupil}!`}</p>
//           }


//           <p className="w-xs md:w-md white">
//             {lo.href === "/" ? Greet[sprache] : ""}
//           </p>
//         </>
//       ) : (
//         <input className='text-gray-800 rounded-sm bg-green-700 px-1 '
//           type="text"
//           placeholder={
//             sprache === 0
//               ? " Gib deinen Namen ein!"
//               : sprache === 1
//                 ? "Enter  your name!"
//                 : sprache === 2
//                   ? "Введіть ім'я!"
//                   : "Entrez votre nom"
//           }
//           value={pupil && lo.href === "/" ? `Hi, ${pupil}!` : so}
//           onChange={e => setSo(e.target.value)}
//         />
//       )
//       }
//       {
//         so !== "" && pupil === "" ? (
//           <button className='ml-0 rounded-sm bg-green-700 p-1 my-2 cursor-pointer' onClick={() => setName(so)}>
//             go
//           </button>
//         ) : (
//           ""
//         )
//       }
//     </div >
//   )
// }



function RootComponent() {
  const [sprache, setSprache] = React.useState<number>(0)
 
  const [da, setDa] = React.useState("")
  const lo = useLocation()
  console.log("lo", lo)
   console.log("sprache", sprache)
  return (

    <div className='max-w-[1250px] m-auto   mt-0 '>

      <MyContext.Provider value={{ da, setDa, sprache, setSprache }}>

        <Header />
        {/* <div className='bg-gray-500 p-2 ml-6 my-5 max-w-50'>
          <Me sprache={sprache} />
        </div> */}
        {/* <button onClick={() => setSprache((prev) => (prev + 1) )}>Sprache</button> */}
         
        <div className='relative  mt-1 p-2 min-h-[600px] mx-1 bg-white rounded-md md:p-5'>
          <Outlet />
        </div>
        {/* <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolpel />,
            },
          ]}
        /> */}
        <Footer />
      </MyContext.Provider>

    </div>

  )
}
