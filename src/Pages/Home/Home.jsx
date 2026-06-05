import CardDetail from "../../components/CardDetail/CardDetail"
import Hero from "../../components/Hero/Hero"
import Konnect from "../../components/konnect/Konnect"
import Offer from "../../components/Offer/Offer"
import Phase from "../../components/Phase/Phase"
import Reward from "../../components/Reward/Reward"
import Team from "../../components/Team/Team"
import Technology from "../../components/Technology/Technology"
import Trusted from "../../components/Trusted/Trusted"
import { heroData } from "../../data"
import './Home.css'


const Home = () => {
  return (
    <section>
      <div className="hero" >
      {heroData.map((el)=>(
         <div key={el.id}> 
            <Hero heading = {el.heading} span = {el.span} desc = {el.desc} buttonText = {el.buttonText} buttonIcon = {el.buttonIcon} heroImg = {el.heroImg} homeDisplay = {el.homeDisplay} />
         </div>
      ))}
      </div>
       <Trusted/>
       <Phase/>
       <CardDetail/>
       <Technology/>
       <Konnect/>
       <Reward/>
       <Offer/>
       <Team/>
    </section>
  )
}

export default Home