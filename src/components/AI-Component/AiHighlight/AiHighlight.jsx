import { AIHighlight } from '../../../data'
import './AiHighlight.css'
import line2 from '/assets/zig-line.png'

const AiHighlight = () => {
  return (
    <section className='ai-highlight-main-section'>
        <div className="ai-highlight-container">
            <div className="ai-highlight-heading">
            <img src={line2} alt='line'/>
            <h3>Soccer <span>Ai Metric</span> Highlights</h3>
            </div>


            {/*********** Card Area *******/}

            <div className='custom-card-area'>
              {AIHighlight.map((el)=>(
                <div className='custom-card-info' key={el.id}>
                    <h4>{el.title}</h4>
                    <p>{el.desc}</p>
                </div>
              ))}
            </div>
           
            {/*********** Card Area *******/}


        </div>
    </section>
  )
}

export default AiHighlight