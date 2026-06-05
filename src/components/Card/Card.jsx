/* eslint-disable react/prop-types */
import './Card.css'

const Card = ({title,img,desc}) => {
  return (
    <div>
        <img src={img} alt={title}/>
            <h4>{title}</h4>
            <p>{desc}</p>
    </div>
  )
}

export default Card