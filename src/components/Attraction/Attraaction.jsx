import { Attraction } from '../../data'
import './Attraction.css'
import line2 from '/assets/zig-line.png'

const Attraaction = () => {
  return (
    <div className='attraction-container'>
        <div className="attraction-heading">
        <img src={line2} alt='line'/>
        <h3>Profile of <span> Participators</span></h3>
        </div>

        <div className='custom-card-area'>
              {Attraction.map((el)=>(
                <div className='custom-card-info' key={el.id}>
                    <h4>{el.title}</h4>
                    <p>{el.desc}</p>
                </div>
              ))}
            </div>
    </div>
  )
}

export default Attraaction