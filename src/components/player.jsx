import React from "react";

import { useAudio } from "../hooks/use-audio";
import { MdPlayCircle, MdStop } from 'react-icons/md'



export const Player = ({ purl }) => {
   const [playing, toggle] = useAudio(purl);
   toggle
   return (<>


      <button className="bg-pink-400 p-2 h-8 w-8 text-center hover:bg-blue-200" onClick={toggle}>{playing ? <MdStop /> : <MdPlayCircle />}</button>

   </>
   );
};
export default Player