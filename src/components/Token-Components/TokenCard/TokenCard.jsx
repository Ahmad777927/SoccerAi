import { TokenCardDetail } from '../../../data'
import './TokenCard.css'
import line2 from '/assets/zig-line.png'
const TokenCard = () => {
  return (
    <section className='token-card-section'>
        <div className="token-card-container">
            <div className="token-card-heading">
            <img src={line2} alt='line'/>
            <h3>Utilities and <span>Benefits</span></h3>
            </div>
            <div className='custom-card-area'>
        {TokenCardDetail.map((el)=>(
            <div className='custom-card-info' key={el.id}>
            <h4>{el.title}</h4>
            <p>{el.desc}</p>
        </div>
        ))}
        </div>
        </div>
    </section>
  )
}

export default TokenCard