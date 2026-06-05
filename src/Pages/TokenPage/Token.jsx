
import { useEffect } from 'react'
import Hero from '../../components/Hero/Hero'
import OfferCard from '../../components/OfferCard/OfferCard'
import TokenAI from '../../components/Token-Components/TokenAI/TokenAI'
import TokenCard from '../../components/Token-Components/TokenCard/TokenCard'
import TokenDetail from '../../components/Token-Components/TokenDetail/TokenDetail'

import Trusted from '../../components/Trusted/Trusted'
import { TokenHero } from '../../data'
import './Token.css'

const Token = () => {

  
  useEffect(() => {
    document.body.classList.add('no-scroll');

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, []);

  return (
    <section className='section-overlay'>

      {/******** For displaying Card if Not Signed In *********/}
    <div className="overlay"></div>
    <div className='offer-card1'>
      <OfferCard/>
    </div>
     {/******** For displaying Card if Not Signed In *********/}

     {TokenHero.map((el)=>(
        <div className='hero' key={el.id}>
            <Hero heading = {el.heading} homeDisplay={el.homeDisplay} span={el.span} desc={el.desc} buttonText={el.buttonText} buttonIcon={el.buttonIcon} heroImg={el.heroImg}/>
        </div>
     ))}
        <Trusted/>
        <TokenCard/>
        <TokenDetail/>
        <TokenAI/>
    </section>
  )
}

export default Token