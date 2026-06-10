import { createFileRoute, Link } from '@tanstack/react-router'
// import logo from '../logo.svg'
import React from 'react'

import MyContext from '../context/MyContext'
import Loreley from '../assets/start/loreley.jpeg'

export const Route = createFileRoute('/')({
  component: App,
})







const Gruss = [
  "Herzlich willkommen!",
  "Welcome!",
  "Bienvenue!",
  "Ласкаво просимо!",
  "أهلاً وسهلاً!"
]

const Intro = [
  "Diese Online-Zeitung wird nicht von professionellen Journalisten gemacht, sondern von engagierten Bürgern und Bürgerinnen. Aus einer Initiative des K.O.M entstanden möchte sie neben den institutionellen Akteuren der Öffentlichkeit diejenigen etablieren, die einst die Schöpfer:innen der Öffentlichkeit waren: Die Bürger der Zivilgesellschaft, die sich nach und nach einen Diskursraum geschaffen haben, der für die Demokratie konstituiert und unverzichtbar ist.",
  "This online newspaper is not created by professional journalists, but by committed citizens. Emerging from an initiative of K.O.M, it aims to establish—alongside institutional actors in the public sphere—those who were once the creators of the public sphere: the citizens of civil society, who have gradually created a space for discourse that is indispensable for democracy.",
  "Ce journal en ligne n’est pas réalisé par des journalistes professionnels, mais par des citoyennes et citoyens engagés. Issu d’une initiative du K.O.M, il vise à établir, aux côtés des acteurs institutionnels de l’espace public, ceux qui en étaient autrefois les créateurs : les citoyens de la société civile, qui ont progressivement créé un espace de débat indispensable à la démocratie.",
  "هذه الصحيفة الإلكترونية لا يُنشئها صحفيون محترفون، بل مواطنون ومواطنات ملتزمون. وقد نشأت عن مبادرة K.O.M، وتهدف إلى ترسيخ، إلى جانب الجهات المؤسسية في الفضاء العام، أولئك الذين كانوا في السابق صُنّاع هذا الفضاء: مواطنو المجتمع المدني الذين أنشأوا تدريجيًا مساحة للنقاش تُعدّ ضرورية للديمقراطية."
]





// const Instruktion = ({ titel, text, link }: Info) => {
//   const [flag, setFlag] = React.useState(false)
//   return (
//     <div className='my-10'>
//       <h2 className='cursor-pointer text-sm md:text-[1rem] hover:text-blue-400' onClick={() => setFlag(!flag)}>&rarr; {titel}</h2>
//       {flag &&
//         <div className='mt-2'>
//           <p>
//             {text}
//           </p>
//           <Link to={link}>&rarr; Zur Übung</Link>
//         </div>
//       }
//     </div>
//   )
// }

function App() {
  // const [ansehen, setAnsehen] = React.useState(false)
  const { sprache } = React.useContext(MyContext)

  return (
    <div className='flex flex-col gap-8 md:flex-row'>


      <div className='flex-2 p-3'>
        <img className='shadow-xl' src={Loreley} alt="Loreley-Felsen" />

        <h1 className=" mb-5 mt-3 text-white"> </h1>
        <h2 className='text-2xl '>{Gruss[sprache]}</h2>


        <p>{Intro[sprache]}</p>
        <p>Herzlich René</p>



      </div>
      <div className='flex-1  my-3 p-2'>


        <h2 className='mb-4'> Ausgaben</h2>
        <hr />
        <ul>
          <li><Link to='/ausgabe1/rhein1'>Ausgabe1</Link></li>
          <li><Link to='/ausgabe2/rhein2'>Ausgabe2</Link></li>
        </ul>
      </div>
    </div>
  )
}
