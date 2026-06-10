
import React from "react"
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
const Artikel = ({ author = "", titel, info, info2 = "", linkref, link2 = "" }) => {
    return (
        <div className="px-2 rounded-sm">

            <motion.article
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: .9 }}
            >

                <Link to={linkref}>&rarr; {titel} {info}</Link><br />
                {link2 !== "" &&
                    <Link to={link2}>&rarr; {titel} {info2}</Link>
                }
                {author !== "" && <>
                    <p className="my-2 text-gray-500  py-1 px-2 text-sm text-gray-400">Autor:in: {author}</p>
                    <hr />
                </>
                }
            </motion.article>
            {author === "" &&
                <hr />
            }
        </div>
    )
}
export default Artikel