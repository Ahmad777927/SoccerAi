import { Link } from 'react-router-dom'
import { upcoming } from '../../data'
import './Tournamant.css'
import line2 from '/assets/zig-line.png'

const Tournamant = () => {
  return (
    <div className='tournamant-container'>
        <div className="tournamanet-heading">
            <img src={line2} alt='line'/>
            <h3>Upcoming <span>Locations</span></h3>
        </div>
         {/******* Country Card Area ********/}

    <div className='custom-card-area'>
              {upcoming.map((el)=>(
                <div className='custom-card-info' key={el.id}>
                    <h4>{el.name}</h4>
                    <Link><button>{el.button}</button></Link>
                </div>
              ))}
    </div>

    {/******* Country Card Area ********/}



    



    </div>
  )
}

export default Tournamant