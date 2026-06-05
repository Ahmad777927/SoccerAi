// import { useEffect } from 'react'
import AiDetail from '../../components/AI-Component/AiDetail/AiDetail'
import AiHighlight from '../../components/AI-Component/AiHighlight/AiHighlight'
import Hero from '../../components/Hero/Hero'
// import OfferCard from '../../components/OfferCard/OfferCard'
import { AIHero } from '../../data'
import './AI.css'

const AI = () => {


  // useEffect(()=>{

  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   }

  // },[])


  return (
    <section>
         <div className="hero ai-hero section-overlay" >

     {/******** For displaying Card if Not Signed In *********/}
     {/* <div className="overlay"></div>
      <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}
          
      {AIHero.map((el)=>(
         <div key={el.id}> 
            <Hero heading = {el.heading} span = {el.span} desc = {el.desc} buttonText = {el.buttonText} buttonIconDisplay = {el.buttonIconDisplay} heroImg = {el.heroImg} homeDisplay = {el.homeDisplay}/>
         </div>
      ))}
      </div>
      <AiDetail/>
      <AiHighlight/>
    </section>
  )
}

export default AI