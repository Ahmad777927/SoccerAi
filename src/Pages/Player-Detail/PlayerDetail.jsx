import Hero from '../../components/Hero/Hero'
import { NftPlayerDetail } from '../../data'
import './PlayerDetail.css'
import Stats from '../../components/NFT-Components/Stats/Stats'
import Perks from '../../components/NFT-Components/Perks/Perks'

const PlayerDetail = () => {
  return (
    <section>
       <div className="hero player-detail-hero" >
      {NftPlayerDetail.map((el)=>(
         <div key={el.id}> 
            <Hero 
            heading = {el.heading} 
            span = {el.span} 
            display={el.none} 
            desc = {el.desc} 
            heroImg={el.heroImg} 
            gap= {el.gap} 
            width1={el.width1} 
            heroImg2= {el.heroImg2}
            purchase = {el.purchase}
            cart={el.cart}
            buttonText= {el.buttonText}
            buttonIcon={el.buttonIcon}
            playerDisplay = {el.playerDisplay}
            homeDisplay={el.homeDisplay}
      />
         </div>
      ))}
      </div>
      <Stats/>
      <Perks/>
    </section>
  )
}

export default PlayerDetail