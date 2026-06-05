import { PhaseData } from '../../data'
import Card from '../Card/Card'
import './Phase.css'
import line2 from '/assets/zig-line.png'


const Phase = () => {
  return (
    <section className='phase-main-section'>
        <div className='phase-main-container'>
            {/******** UpperPhase Area *********/}

            <div className='upper-phase-area'>
                <img src={line2} alt='line'/>
                <h3>Soccer AI <span>Phases</span></h3>
            </div>    
            {/******** UpperPhase Area *********/}

            {/********* Card Compenent **********/}
            <div className='card-section'>
            {PhaseData.map((el)=>(
              <div className='card-body1' key={el.id}>
                <Card img = {el.img} title = {el.title} desc= {el.desc}/>
              </div>
            ))}
            </div>
            {/********* Card Compenent **********/}
        </div>
    </section>
  )
}

export default Phase