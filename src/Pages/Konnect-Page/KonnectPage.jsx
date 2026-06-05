
// import { useEffect } from 'react'
import Card from '../../components/Card/Card'
import Connect from '../../components/Connect/Connect'
import Hero from '../../components/Hero/Hero'
import Map from '../../components/Map/Map'
// import OfferCard from '../../components/OfferCard/OfferCard'
import { konnectCard, konnectHero, } from '../../data'
import './KonnectPage.css'
import line2 from '/assets/zig-line.png'


const KonnectPage = () => {

  // useEffect(() => {
  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   };
  // }, []);


  return (
    <section className='konnect-section section-overlay'>


    {/******** For displaying Card if Not Signed In *********/}
    {/* <div className="overlay"></div>
      <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}


      <div className="hero konnect-hero" >
      {konnectHero.map((el)=>(
         <div key={el.id}> 
            <Hero textImg = {el.TextImg} desc = {el.desc} buttonText = {el.buttonText} buttonIcon = {el.buttonIcon} heroImg = {el.heroImg} homeDisplay = {el.homeDisplay} />
         </div>
      ))}
      </div>


      
       {/********* Card Compenent **********/}
       <div className='zig-line'><img src={line2} alt='line'/></div>
       <div className='card-section'>
            {konnectCard.map((el)=>(
              <div className='card-body1' key={el.id}>
                <Card img = {el.img} title = {el.title} desc= {el.desc}/>
              </div>
            ))}
            </div>
        {/********* Card Compenent **********/}

      
      <Map/>
      <Connect/>

    </section>
  )
}

export default KonnectPage