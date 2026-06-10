
import React, { useEffect } from "react"

export default function RVideo({ video: video, title }) {

  const [youtube, setYoutube] = React.useState("nein")


  function tue() {
    window.localStorage.setItem("youtube", "ja")
    setYoutube("ja")
  }

  useEffect(() => {
    const d = window.localStorage.getItem("youtube")
    if (d === "ja") setYoutube("ja")
  }, [])
  return (
    <>
      <div className="w-[100%]">
        {youtube === "ja" ?
          <div className="my-2 w-full">

            <iframe

              title={title}
              src={video}
              allowFullScreen={true}

            />
          </div>


          :
          <div className="px-2 bg-gray-100">
            <button className="text-left text-gray-900   font-md  hover:text-gray-500" onClick={() => tue()}>

              &rarr; <span className="text-red-500">Video laden?</span> <br />Ich stimme dann den Datenschutzbestimmungen der jeweiligen Video-Plattform (Vimeo | Youtube) zu.
            </button>
          </div>
        }

      </div>
    </>

  )
}

