import { perkDetail } from '../../../data'
import './Perks.css'
import line2 from '/assets/zig-line.png'

const Perks = () => {
  return (
    <section className='perks.main-section'>
        <div className="perks-main-area">
        <div className="perks-heading-area">
            <img src={line2} alt='line'/>
            <h3>Perks With <span>This Nft</span></h3>
        </div>

            {/******** Perks Card Area *********/}

            <div className='custom-card-area'>
              {perkDetail.map((el)=>(
                <div className='custom-card-info' style={{height:el.height}} key={el.id}>
                    <h4>{el.title}</h4>
                    <p>{el.desc}</p>
                </div>
              ))}
            </div>

            {/******** Perks Card Area *********/}

        </div>
    </section>
  )
}

export default Perks