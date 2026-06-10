import {useState,useEffect,useRef} from "react";

export const useAudio = purl => {
    const [audio] = useState(typeof Audio!=="undefined" && new Audio(purl));
    const [playing, setPlaying] = useState(false);
    const [dauer, setDauer] = useState(0);
    const [zeit, setZeit] = useState(0);
    const [czeit, setCZeit] = useState(0);
  
    const toggle = () => {
    audio.muted=false
    setDauer(audio.duration)
    setPlaying(!playing)
  
    }



   useEffect(()=>{
    
   audio.muted=true
  
  setCZeit(audio.current)
   },[audio])



    useEffect(() => {
     function mach(){
      playing ? audio!==undefined&&audio.play() : audio!==undefined&&audio.pause();
     }
      setTimeout(mach(),400)
     
      },
      [playing,audio] 
    );

    
  
    useEffect(() => {
     audio!==undefined&& audio.addEventListener('ended', () => setPlaying(false));
     audio!==undefined&& audio.addEventListener('timeupdate', () => setCZeit(audio.currentTime));
      return () => {
        audio!==undefined&&audio.removeEventListener('ended', () => setPlaying(false));
        audio!==undefined&&audio.removeEventListener('ttimeupdate', () => setPlaying(0));
       
      };
    },[playing,audio]);
  
    return [playing, toggle,dauer,zeit,czeit];
  };
  
  