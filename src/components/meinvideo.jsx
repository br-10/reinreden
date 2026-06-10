
const MeinVideo = ({ title, video, info = "" }) => {
  return (
    <div>

      <div>
        <iframe
          title={title}
          src={video}
          width="320"

          allowFullScreen={true}

        />

      </div>

    </div>
  )

}
export default MeinVideo