import React from "react";
import { Link } from '@tanstack/react-router'
import { number } from "motion/react";
const Bilder = ({ bild, titel, linkref = "", alt = "", w , h=""}) => {
    return (
        <div className="borer-1">
            <img src={bild} alt={alt} width={w} className="rounded-md" height={h!==""?h:""} />
            {linkref !== "" ?
                <Link to={linkref} alt="" >{titel}</Link>
                :
                <p>{titel}</p>
            }
        </div>
    )
}
export default Bilder