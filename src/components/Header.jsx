
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import React, { useState } from 'react'
import MyContext from '../context/MyContext'
import { Home, Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { sprache, setSprache, setTextSliceWert, textslicewert } = React.useContext(MyContext)


  return (
    <div className='relative mx-1 my-4'>
      <header className="rounded-xl pb-4 flex items-center bg-gray-100 p-1 text-gray-900 shadow-sm">

        <button
          onClick={() => setIsOpen(true)}
          className="p-2 ml-2 mt-2 md:mt-0 hover:bg-gray-200 cursor-pointer rounded-lg transition-colors"
          aria-label="Open menu"
        >
          <Menu size={39} />
        </button>
        <h2 className="ml-4 text-green-400 mt-0  text-md md:text-2  xl font-semibold">
          <Link to="/">
            R(h)einreden. <br /><span className="text-sm lg:text-lg">Die Online-Zeitung für Bürger von Bürgern!</span>
          </Link>

        </h2>

         <motion.div

          initial={{ position: 'absolute', display: 'flex', right: 1500 }}
          animate={{ right: 10 }}
          transition={{ duration: 2 }}
          className='mb-10 rounded-md bg-gray-700 p-0'>
          <button className={sprache === 0 ? 'hover:text-green-500 mx-2 p-1 text-red-500 bg-gray-600 active:text-green-300 cursor-pointer px-3 mx-2' : 'text-green-500 cursor-pointer px-3 mx-2'} onClick={() => setSprache(0)}>D</button>
          <button className={sprache === 1 ? 'hover:text-green-500 mx-2 p-1 text-red-500 bg-gray-600 active:text-green-300 cursor-pointer px-3 mx-2' : 'text-green-500 cursor-pointer px-3 mx-2'} onClick={() => setSprache(1)}>EN</button>

          <button className={sprache === 2 ? 'hover:text-green-500 mx-2 p-1 text-red-500 bg-gray-600 active:text-green-300 cursor-pointer px-3 mx-2' : 'text-green-500 cursor-pointer px-3 mx-2'} onClick={() => setSprache(2)}>FR</button>
          <button className={sprache === 3 ? 'hover:text-green-500 mx-2 p-1 text-red-500 bg-gray-600 cursor-pointer px-3 mx-2' : 'text-green-500 cursor-pointer px-3 mx-2'} onClick={() => setSprache(3)}>UK</button>
          <button className={sprache === 4 ? 'hover:text-green-500 mx-2 p-1 text-red-500 bg-gray-600 cursor-pointer px-3 mx-2' : 'text-green-500 cursor-pointer px-3 mx-2'} onClick={() => setSprache(4)}>AR</button>
        </motion.div> 

      </header>

      <aside
        className={`fixed top-0 z-200 left-0 h-full w-80 bg-white text-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between p-4 border-gray-700">
          <h2 className="text-xl font-bold">Navigation</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:text-gray-300 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex shadow-2xl flex-col p-1 md:px-4 overflow-y-auto">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:text-gray-300 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-gray-600 hover:bg-cyan-700 transition-colors mb-2 mx-2',
            }}
          >

            <span className="font-medium"> <Home size={20} /></span>
          </Link>


          <hr className="my-3" />
          <Link to="/ausgabe1/rhein1"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:text-gray-300 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-gray-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >

            <h2 className="ml-0 text-sm md:text-md font-semibold">
              Ausgabe 1
            </h2>
          </Link>
          <hr className="my-3" />
          <Link to="/ausgabe2/rhein2"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:text-gray-300 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-gray-600 hover:bg-cyan-700 transition-colors mx-2 mb-2',
            }}
          >

            <h2 className="ml-0 text-sm md:text-md font-semibold">
              Ausgabe 2
            </h2>
          </Link>



          <hr className="my-3" />
          <Link to="/impressum"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:text-gray-300 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-gray-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >

            <h2 className="ml-0 text-sm md:text-md font-semibold">
              Impressum
            </h2>

          </Link>
          <Link to="/kontakt"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:text-gray-300 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-gray-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >

            <h2 className="ml-0 text-sm md:text-md font-semibold">
              Kontakt
            </h2>

          </Link>
          <Link to="/datenschutz"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:text-gray-300 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-gray-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >

            <h2 className="ml-0 text-sm md:text-md font-semibold">
              Datenschutz
            </h2>

          </Link>
        </nav>
      </aside>
    </div>
  )
}
