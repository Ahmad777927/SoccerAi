import { Link } from 'react-router-dom'
import './HighlightCountry.css'
import country from '/assets/country.png'
import club from '/assets/club.png'


const HighlightCountry = () => {
  
  return (
    <div className='highlight-country-main-container'>
        <div className="left-side-highlight-country">
            <h3>Select Countries & Club</h3>
        </div>
        <div className="right-side-highlight-country">
               <div className="country-area">
               <Link>
                    <img src = {country} alt='country'/>
                    <h5>Country</h5>
               </Link>
               </div>

               <div className="club-area">
               <Link>
                    <img src = {club} alt='club'/>
                    <h5>Clubs</h5>
               </Link>
               </div>
        </div>
    </div>
  )
}

export default HighlightCountry