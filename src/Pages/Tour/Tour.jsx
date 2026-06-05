// import { useEffect } from 'react'
import Attraaction from '../../components/Attraction/Attraaction'
import Hero from '../../components/Hero/Hero'
import HighlightCountry from '../../components/Highlight-Country/HighlightCountry'
import Highlight from '../../components/Highlight-Touramant/Highlight'
import Location from '../../components/Location/Location'
// import OfferCard from '../../components/OfferCard/OfferCard'
import Participent from '../../components/Participent/Participent'
import Tournamant from '../../components/Upcoming-Tournamant/Tournamant'
import { ToursHero} from '../../data'
import './Tour.css'

const Tour = () => {


  // useEffect(() => {
  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   };
  // }, []);


  return (
    <section className='section-overlay'>
    <div className="hero teampage-hero" >

     {/******** For displaying Card if Not Signed In *********/}
    {/* <div className="overlay"></div>
      <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}

      {ToursHero.map((el)=>(
         <div key={el.id}> 
            <Hero heading = {el.heading} span = {el.span} desc = {el.desc}  />
         </div>
      ))}
      </div>
      <Location/>
      <Tournamant/>
      <Highlight/>
      <Participent/>
      <HighlightCountry/>
      <Attraaction/>
    </section>
  )
}

export default Tour