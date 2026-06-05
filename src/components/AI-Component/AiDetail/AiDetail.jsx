import { AICardDetail } from '../../../data'
import Card from '../../Card/Card'
import './AiDetail.css'
import line2 from '/assets/zig-line.png'


const AiDetail = () => {
  return (
    <section className='ai-detail-main-section'>
        <div className="ai-detail-container">
            <div className="ai-detail-heading">
                 <img src={line2} alt='line'/>
                 <h3>AI for <span>Players</span>, <span>Coaches</span>, <br /> <span>Clubs</span> and <span>Fans</span></h3>
            </div>

           {/******** AI Card Area ********/}

            {/********* Card Compenent **********/}
            <div className='card-section'>
                {AICardDetail.map((el)=>(
                  <div className='card-body1' key={el.id}>
                 <Card img = {el.img} title = {el.title} desc= {el.desc}/>
                </div>
                ))}
            </div>
            {/********* Card Compenent **********/}

           {/******** AI Card Area ********/}

        </div>
    </section>
  )
}

export default AiDetail