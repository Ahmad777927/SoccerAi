// import { useEffect } from 'react'
import Hero from '../../components/Hero/Hero'
// import OfferCard from '../../components/OfferCard/OfferCard'
import { RewardHero, rwdDetail} from '../../data'
import './RewardPage.css'

const RewardPage = () => {

  // useEffect(() => {
  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   };
  // }, []);


  return (
    <section className='reward-page-section section-overlay'>

      {/******** For displaying Card if Not Signed In *********/}
      {/* <div className="overlay"></div>
    <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}
      
    <div className="hero teampage-hero" >
      {RewardHero.map((el)=>(
         <div key={el.id}> 
            <Hero heading = {el.heading} span = {el.span} desc = {el.desc}  />
         </div>
      ))}
      </div>

      <div className='reward-detail-area'>
                {rwdDetail.map((el)=>(
                    <div className='reward-content' key={el.id}>
                        <div className='left-side-reward-area'>
                            <span>{el.point}</span>
                            <h3>{el.title} <span>{el.span}</span> </h3>
                            <p>{el.desc}</p>
                        </div>

                        <div className='right-side-reward-area'>
                            <img src={el.img} alt={el.title}/>
                        </div>

                    </div>
                ))}
            </div>


    </section>
  )
}

export default RewardPage