// import { useEffect } from 'react'
import Hero from '../../components/Hero/Hero'
// import OfferCard from '../../components/OfferCard/OfferCard'
import {  teamDetail, teamHero } from '../../data'
import './TeamPage.css'

const TeamPge = () => {

  // useEffect(()=>{

  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   }

  // },[])

  return (
    <section className='teampage-section section-overlay'>


   {/******** For displaying Card if Not Signed In *********/}
    {/* <div className="overlay"></div>
      <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}


    <div className="hero teampage-hero soccer-hero" >
      {teamHero.map((el)=>(
         <div key={el.id}> 
            <Hero heading = {el.heading} span = {el.span} desc = {el.desc}  />
         </div>
      ))}
      </div>
          {/*********** Card Area *******/}

          <div className='custom-card-area'>
              {teamDetail.map((el)=>(
                <div className='custom-card-info' key={el.id}>
                    <img src = {el.img} alt = {el.title}/>
                    <h4>{el.title}</h4>
                    <span>{el.span}</span>
                    <p>{el.desc}</p>
                </div>
              ))}
            </div>
           
            {/*********** Card Area *******/}
    </section>
  )
}

export default TeamPge