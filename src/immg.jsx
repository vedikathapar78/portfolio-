import { useState } from 'react'


const FeatureBox = ({ defaultImg, hoverImg, title, description }) => {

  
  const [img, setImg] = useState(defaultImg)

  return (
    <div
      className="box1"
      
      onMouseEnter={() => setImg(hoverImg)}
      onMouseLeave={() => setImg(defaultImg)}
    >
      <img src={img} alt={title} className="myimg" />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default FeatureBox