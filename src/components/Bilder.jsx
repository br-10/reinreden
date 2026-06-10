import React from "react";
import { Link } from '@tanstack/react-router'
import { number } from "motion/react";
const Bilder = ({ bild, titel, linkref = "", alt = "", w }) => {
    return (
        <div>
            <img src={bild} alt={alt} width={w} />
            {linkref !== "" ?
                <Link to={linkref} alt="" >{titel}</Link>
                :
                <p>{titel}</p>
            }
        </div>
    )
}
export default Bilder