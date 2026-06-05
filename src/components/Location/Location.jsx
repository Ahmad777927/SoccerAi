import { Locations } from '../../data'
import './Location.css'
import line2 from '/assets/zig-line.png'

const Location = () => {
  return (
    <div className='location-main-container'>
    <div className="location-heading">
        <img src={line2} alt='line'/>
        <h3>Prestigious <span>Locations</span></h3>
    </div>

    {/******* Country Card Area ********/}

    <div className='custom-card-area'>
              {Locations.map((el)=>(
                <div className='custom-card-info' key={el.id}>
                    <img src = {el.flag} alt = {el.name}/>
                    <h4>{el.name}</h4>
                </div>
              ))}
    </div>

    {/******* Country Card Area ********/}


    </div>
  )
}

export default Location