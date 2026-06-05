import { PlayerStats } from '../../../data'
import Card from '../../Card/Card'
import './Stats.css'
import line2 from '/assets/zig-line.png'

const Stats = () => {
  return (
    <section className='stats-main-section'>
        <div className="stats-main-container">
            <div className="stats-main-heading">
                 <img src={line2} alt='line'/>
                 <h3>Player <span>Stats</span></h3>
            </div>

            {/******** Stats Card Area *********/}

            <div className='card-section player-card-section'>
            {PlayerStats.map((el)=>(
              <div className='card-body1' key={el.id}>
                <Card img = {el.img} title = {el.title} desc= {el.desc}/>
              </div>
            ))}
            </div>

            {/******** Stats Card Area *********/}

        </div>
    </section>
  )
}

export default Stats