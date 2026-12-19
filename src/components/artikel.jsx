
import React,{lazy,Suspense} from "react"
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import Loading from "./loading"
import Bilder from "./Bilder"

const Artikel = ({ author = "", bild="", titel, info, info2 = "", linkref, link2 = "" }) => {
    return (
        <> 
        <hr className='my-4 border-blue-300' />
        <div className="px-2 py-3 my-1 max-w-[900px]  flex flex-col gap-6 rounded-md md:flex-row">
           
                 <div className="flex-1">
                <Link to={linkref}> <h2 className="arttitel"><span className="text-sm">&rarr;</span> {titel}</h2> </Link>
                <p className="ml-8">{info}</p>
                {link2 !== "" &&
                    <Link className="ml-8" to={link2}>&rarr; {titel} {info2}</Link>
                }
                
                {author !== "" && <>
                    <p className="my-2 ml-8 text-gray-500  py-1  text-sm text-gray-400">Autor:in: {author}</p>
                   
                </>
                }
            </div>
            <div className="flex-1">
     <motion.div
                initial={{ opacity: 0 ,display:'flex-1'}}
                animate={{ opacity: 1 }}
                transition={{ duration: .9 }}

            >
                
                    {
                        bild!=="" &&
                         <Suspense fallback={<Loading />}>
                        <Bilder w="300" h="100" bild={bild!==""?bild:""} titel="" />
                    </Suspense>
                    }
                 </motion.div>
                
            </div>
    
 
           
        </div>
        </>
    )
}
export default Artikel