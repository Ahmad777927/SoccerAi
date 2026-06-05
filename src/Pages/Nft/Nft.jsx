
// import { useEffect } from 'react'
import Hero from '../../components/Hero/Hero'
import Benefit from '../../components/NFT-Components/Benefit/Benefit'
// import OfferCard from '../../components/OfferCard/OfferCard'
import { NftHero } from '../../data'
import './Nft.css'


const Nft = () => {

  // useEffect(() => {
  //   document.body.classList.add('no-scroll');

  //   return () => {
  //     document.body.classList.remove('no-scroll');
  //   };
  // }, []);


  return (

    

    <section className='section-overlay'>

      {/******** For displaying Card if Not Signed In *********/}
      {/* <div className="overlay"></div>
    <div className='offer-card1'>
      <OfferCard/>
    </div> */}
     {/******** For displaying Card if Not Signed In *********/}
      
    <div className='hero nft-hero'>
      {NftHero.map((el)=>(
        <div key={el.id}>
            <Hero 
            heading = {el.heading} 
            span = {el.span} 
            desc = {el.desc} 
            buttonText = {el.buttonText}  
            buttonIcon = {el.buttonIcon} 
            heroImg = {el.heroImg} 
            width= {el.width}
            gap={el.gap} 
            homeDisplay = {el.homeDisplay}
            marginTop = {el.marginTop}
            />
        </div>
      ))}
    </div>

      <Benefit/>

    </section>
  )
}

export default Nft