import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import React, { useState } from 'react'
import MyContext from '../context/MyContext'
import { Home, Menu, X } from 'lucide-react'


export default function Footer() {
    return (
        <div className='flex w-full border-1 border-gray-200 m-auto absolute mb-13 flex-col max-w-[1280px]  place-content-center justify-around around  text-white px-10 sm:flex-row'>

            <button><Link to="/impressum">Impressum</Link></button>
            <button><Link to="/datenschutz">Datenschutz</Link></button>
            <button><Link to="/kontakt">Kontakt</Link></button>
        </div>
    )
}